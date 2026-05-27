import React, { useState, useEffect } from 'react';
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
import { getClass, postCreateClass, updateClass } from '../../controller/CommonController';


const ClassManager = () => {
    const navigation = useNavigation();
    const [classes, setClasses] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [className, setClassName] = useState('');
    const [section, setSection] = useState('A');
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);


    const sections = ['A', 'B', 'C', 'D', 'E', 'F'];

    // Pull to Refresh Handler
    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await fetchClasses();
        setRefreshing(false);
    }, []);



    const fetchClasses = async () => {
        try {
            const response = await getClass();
            if (response?.status == 200) {
                setClasses(response.data);
            } else {
                setClasses([]);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load classes');
            setClasses([]);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            fetchClasses();
        }, [])
    );

    const handleSubmit = async () => {
        if (!className.trim()) {
            Alert.alert('Error', 'Class name likhna zaroori hai');
            return;
        }

        setLoading(true);

        try {
            const payload = {
                name: className.trim(),
                // section: section,  
            };
            const response = await postCreateClass(payload);
            console.log('postCreateClass Response---------------->>>>>>>>>>', response);
            if (response?.status === 200 || response?.success) {
                if (response?.status === 201 || response?.success) {
                    Alert.alert('✅ Success', 'Class created successfully');
                } else {
                    Alert.alert('✅ Success', 'New class created successfully');
                }
                setModalVisible(false);
                resetForm();
                fetchClasses();
            } else {
                Alert.alert('Error', response?.message || 'Failed to save class');
            }


        } catch (error) {
            console.error('Submit Error:', error);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const openEditModal = (item) => {
        console.log('item---------->>>>>>>>>>>>', item)
        setClassName(item.name);
        setSection(item.section);
        setIsEditing(true);
        setEditingId(item._id);
        setModalVisible(true);
    };

    const resetForm = () => {
        setClassName('');
        setSection('A');
        setIsEditing(false);
        setEditingId(null);
    };

    const openCreateModal = () => {
        resetForm();
        setModalVisible(true);
    };

    const handleupdate = async () => {
        if (!className.trim()) {
            Alert.alert('Error', 'className can not be empty');
            return;
        }
        setLoading(true);
        try {
            const payload = {
                name: className.trim(),
            };
            const response = await updateClass(payload, editingId);
            if (response?.status === 200) {
                Alert.alert('✅ Success', 'Class updated successfully');
                setModalVisible(false);
                resetForm()
                fetchClasses();
            } else {
                Alert.alert('Error', response?.message || 'Failed to save subject');
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const renderClassItem = ({ item, index }) => (
        <View style={styles.classCard}>
            {/* Numbering */}
            <View style={styles.numberContainer}>
                <Text style={styles.numberText}>{index + 1}</Text>
            </View>

            <View style={styles.classInfo}>
                <Text style={styles.classNameText}>
                    {item.name}
                </Text>
            </View>

            <TouchableOpacity
                style={styles.editButton}
                onPress={() => {
                    openEditModal(item)
                }}
            >
                <Text style={styles.editEmoji}>✏️</Text>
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
                        🪑 Manage Classes
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Add and organize classes
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>


            {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => { navigation.goBack() }}>
                    <Text style={styles.backButtonText}>⬅️</Text>
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Manage Classes</Text>

                <View style={{ width: 40 }} />
            </View> */}


            <View style={styles.createButtonContainer}>
                <TouchableOpacity style={styles.createButton} onPress={openCreateModal}>
                    <Text style={styles.createButtonText}>+ Create New Class</Text>
                </TouchableOpacity>
            </View>

            {/* Classes List */}
            {loading && !modalVisible ? (
                <ActivityIndicator size="large" color="#6366f1" style={{ marginTop: 50 }} />
            ) : (
                <FlatList
                    data={classes}
                    keyExtractor={(item) => item?._id.toString()}
                    renderItem={renderClassItem}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No classes yet. Tap "Create New Class" to add.</Text>
                    }
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            colors={['#6366f1']}
                            tintColor="#6366f1"
                        />
                    }
                />
            )}

            {/* Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>
                            {isEditing ? '✏️ Edit Class' : '➕ Create New Class'}
                        </Text>

                        <Text style={styles.label}>Class Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. KG1, Class 1"
                            placeholderTextColor="#64748b"
                            value={className}
                            onChangeText={setClassName}
                            autoCapitalize="characters"
                        />

                        {/* <Text style={styles.label}>Select Section</Text>
                        <View style={styles.sectionContainer}>
                            {sections.map((sec) => (
                                <TouchableOpacity
                                    key={sec}
                                    style={[
                                        styles.sectionOption,
                                        section === sec && styles.sectionOptionSelected,
                                    ]}
                                    onPress={() => setSection(sec)}
                                >
                                    <Text
                                        style={[
                                            styles.sectionTextOption,
                                            section === sec && styles.sectionTextOptionSelected,
                                        ]}
                                    >
                                        {sec}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View> */}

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
                                        {isEditing ? 'Update Class' : 'Create Class'}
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
    container: {flex: 1},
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
    backButton: {
        padding: 6,
    },
    backButtonText: {
        fontSize: 20,
        color: '#1e2937',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1e2937',
    },

    createButtonContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 8,
        backgroundColor: '#f8fafc',
    },
    createButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    createButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },

    listContainer: {
        paddingHorizontal: 16,
        paddingBottom: 30,
    },
    classCard: {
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
    classInfo: {
        flex: 1,
    },
    classNameText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1e2937',
    },
    sectionText: {
        fontSize: 15,
        color: '#64748b',
        marginTop: 4,
    },
    editButton: {
        padding: 10,
    },
    editEmoji: {
        fontSize: 24,
    },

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
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    sectionContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 32,
    },
    sectionOption: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    sectionOptionSelected: {
        backgroundColor: '#6366f1',
        borderColor: '#6366f1',
    },
    sectionTextOption: {
        color: '#475569',
        fontSize: 18,
        fontWeight: '600',
    },
    sectionTextOptionSelected: {
        color: '#ffffff',
    },
    modalButtonContainer: {
        flexDirection: 'row',
        gap: 12,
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
        backgroundColor: '#6366f1',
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
    numberContainer: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#6366f1',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    numberText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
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

export default ClassManager;