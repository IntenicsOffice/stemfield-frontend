import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    Modal,
    StyleSheet,
    Alert,
    ActivityIndicator,
    StatusBar,
    RefreshControl
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { deleteSubjects, getAllSubjects, postCreateSubjects, updateSubjects } from '../../controller/CommonController';


const SubjectManager = () => {
    const navigation = useNavigation();

    const [subjects, setSubjects] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [subjectName, setSubjectName] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // Pull to Refresh
    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await fetchSubjects();
        setRefreshing(false);
    }, []);

    const fetchSubjects = async () => {
        try {
            const response = await getAllSubjects();
            if (response?.status === 200) {
                setSubjects(response.data || []);
            } else {
                setSubjects([]);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load subjects');
            setSubjects([]);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            fetchSubjects();
        }, [])
    );

    const handleSubmit = async () => {
        if (!subjectName.trim()) {
            Alert.alert('Error', 'Subject name likhna zaroori hai');
            return;
        }

        setLoading(true);

        try {
            const payload = {
                name: subjectName.trim(),
                description: description.trim(),
            };

            const response = await postCreateSubjects(payload);
            console.log('postCreateSubjects------>>>>>>>>>>>>', response)
            if (response?.status === 201 || response?.success) {
                Alert.alert('✅ Success', 'Subject create successfully');
                setModalVisible(false);
                resetForm();
                fetchSubjects();
            } else {
                Alert.alert('Error', response?.message || 'Failed to save subject');
            }
        } catch (error) {
            console.error('Submit Error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleupdate = async () => {
        if (!subjectName.trim()) {
            Alert.alert('Error', 'Subject name likhna zaroori hai');
            return;
        }
        setLoading(true);
        try {
            const payload = {
                name: subjectName.trim(),
                description: description.trim(),
            };
            const response = await updateSubjects(payload, editingId);
            console.log('postCreateSubjects------>>>>>>>>>>>>', response)
            if (response?.status === 201 || response?.success) {
                Alert.alert('✅ Success', 'Subject updated successfully');
                setModalVisible(false);
                resetForm();
                fetchSubjects();
            } else {
                Alert.alert('Error', response?.message || 'Failed to save subject');
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCard = (classId) => {
        Alert.alert(
            'Delete File',
            'Are you sure you want to delete this ?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel'
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            const response = await deleteSubjects(classId)
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('🎉 Success!', 'Subject deleted successfully', [{ text: 'OK' }]);
                                fetchSubjects()
                            } else {
                                Alert.alert(
                                    '❌ Failed',
                                    response?.message || 'Something went wrong'
                                );
                            }
                        } catch (error) {
                            console.log(error);
                            Alert.alert('Error', 'File delete failed');
                        }
                    }
                }
            ]
        );
    };

    const openEditModal = (item) => {
        setSubjectName(item.name || item.subjectName || '');
        setDescription(item.description || '');
        setIsEditing(true);
        setEditingId(item.id || item._id);
        setModalVisible(true);
    };

    const resetForm = () => {
        setSubjectName('');
        setDescription('');
        setIsEditing(false);
        setEditingId(null);
    };

    const openCreateModal = () => {
        resetForm();
        setModalVisible(true);
    };

    const renderSubjectItem = ({ item, index }) => (
        <View style={styles.subjectCard}>
            <View style={styles.numberContainer}>
                <Text style={styles.numberText}>{index + 1}</Text>
            </View>

            <View style={styles.subjectInfo}>
                <Text style={styles.subjectNameText}>
                    {item.name || item.subjectName}
                </Text>
                {item.description ? (
                    <Text style={styles.descriptionText} numberOfLines={2}>
                        {item.description}
                    </Text>
                ) : null}
            </View>

            <TouchableOpacity
                style={styles.editButton}
                onPress={() => handleDeleteCard(item._id)}
            >
                <Text style={styles.editEmoji}>🗑️</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>

            <StatusBar
                backgroundColor="#4F46E5"
                barStyle="light-content"
            />
            <View style={styles.topHeader}>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}>

                    <Text style={styles.backText}>
                        ←
                    </Text>

                </TouchableOpacity>

                <View style={{ alignItems: 'center' }}>

                    <Text style={styles.topHeaderText}>
                        📚 Manage Subjects
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Create and manage subjects
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>
            {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.backButtonText}>⬅️</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manage Subjects</Text>
                <View style={{ width: 40 }} />
            </View> */}

            <View style={styles.createButtonContainer}>
                <TouchableOpacity style={styles.createButton} onPress={openCreateModal}>
                    <Text style={styles.createButtonText}>+ Create New Subject</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={subjects}
                keyExtractor={(item) => (item?._id || item?.id)?.toString()}
                renderItem={renderSubjectItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        No subjects yet. Tap "Create New Subject" to add.
                    </Text>
                }
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#34C759']}
                        tintColor="#34C759"
                    />
                }
            />

            {/* Modal with Description */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {isEditing ? '✏️ Edit Subject' : '📚 Create New Subject'}
                        </Text>

                        <Text style={styles.label}>Subject Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Mathematics, Physics"
                            placeholderTextColor="#64748b"
                            value={subjectName}
                            onChangeText={setSubjectName}
                            autoCapitalize="words"
                        />

                        <Text style={styles.label}>Description (Optional)</Text>
                        <TextInput
                            style={[styles.input, styles.descriptionInput]}
                            placeholder="Enter subject description..."
                            placeholderTextColor="#64748b"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />

                        <View style={styles.modalButtonContainer}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => {
                                    setModalVisible(false);
                                    resetForm();
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.submitButton}
                                onPress={isEditing ? handleupdate : handleSubmit}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.submitButtonText}>
                                        {isEditing ? 'Update Subject' : 'Create Subject'}
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        elevation: 3,
    },
    backButton: { padding: 6 },
    backButtonText: { fontSize: 20, color: '#1e2937' },
    headerTitle: { fontSize: 22, fontWeight: '700', color: '#1e2937' },

    createButtonContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
        top:-5
    },
    createButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    createButtonText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '600',
    },

    listContainer: { paddingHorizontal: 16, paddingBottom: 30 },
    subjectCard: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 18,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    numberContainer: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#4F46E5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    numberText: { color: '#ffffff', fontSize: 17, fontWeight: '700' },

    subjectInfo: { flex: 1 },
    subjectNameText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1e2937',
    },
    descriptionText: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 6,
        lineHeight: 20,
    },

    editButton: { padding: 10 },
    editEmoji: { fontSize: 24 },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#ffffff',
        width: '88%',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 20,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1e2937',
        textAlign: 'center',
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        color: '#475569',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        color: '#1e2937',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    descriptionInput: {
        height: 120,
    },

    modalButtonContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 10,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    cancelButtonText: {
        color: '#475569',
        fontSize: 16,
        fontWeight: '600',
    },
    submitButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: '#34C759',
        alignItems: 'center',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },
    emptyText: {
        textAlign: 'center',
        color: '#64748b',
        fontSize: 17,
        marginTop: 80,
    },
    topHeader: {
        backgroundColor: '#4F46E5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 22,
        paddingBottom: 20,
        paddingHorizontal: 18,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28
    },

    backBtn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center'
    },

    backText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
        top: -3
    },

    topHeaderText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '800'
    },

    headerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        marginTop: 4
    },
});

export default SubjectManager;