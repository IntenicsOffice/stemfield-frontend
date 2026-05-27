import React, { useState, useCallback } from 'react';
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
    RefreshControl,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import { deleteSubjectLesson, getClass, getLessions, postCreateLession } from '../../controller/CommonController';
import { getAllSubjects } from '../../controller/CommonController';

const LessonManager = () => {
    const navigation = useNavigation();

    const [classes, setClasses] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [lessonName, setLessonName] = useState('');
    const [description, setDescription] = useState('');
    const [modalLoading, setModalLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [lessonData, setLessonData] = useState([]);

    // Fetch Classes and Subjects
    const fetchDropdownData = async () => {
        try {
            const classRes = await getClass();
            const subjectRes = await getAllSubjects();
            if (classRes?.status === 200) setClasses(classRes.data || []);
            if (subjectRes?.status === 200) setSubjects(subjectRes.data || []);
        } catch (err) {
            Alert.alert('Error', 'Failed to load classes or subjects');
        }
    };


    const fetchSubjects = async () => {
        try {
            const response = await getLessions();
            console.log('getLessions-------', response);
            if (response?.success && response?.status === 200) {
                setLessonData(response.data || []);
            } else {
                setLessonData([]);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load lessons');
            setLessonData([]);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchDropdownData();
            fetchSubjects()
        }, [])
    );

    const resetForm = () => {
        setSelectedClass('');
        setSelectedSubject('');
        setLessonName('');
        setDescription('');
        setIsEditing(false);
        setEditingId(null);
    };

    const openCreateModal = () => {
        resetForm();
        setModalVisible(true);
    };

    const handleSubmit = async () => {
        if (!selectedClass) {
            Alert.alert('Error', 'Please select a Class');
            return;
        }

        if (!selectedSubject) {
            Alert.alert('Error', 'Please select a Subject');
            return;
        }

        if (!lessonName.trim()) {
            Alert.alert('Error', 'Lesson name likhna zaroori hai');
            return;
        }
        setModalLoading(true);
        try {
            const payload = {
                academicLevel: selectedClass,
                subject: selectedSubject,
                name: lessonName.trim(),
                description: description.trim(),
            };
            const response = await postCreateLession(payload);

            console.log('postCreateLession-----', response);

            // ✅ Proper response check
            if (response && response.success) {
                Alert.alert('✅ Success', isEditing ? 'Lesson Updated Successfully' : 'Lesson Created Successfully');
                setModalVisible(false);
                resetForm();
                fetchSubjects()

            } else {
                Alert.alert('Error', response?.message || 'Failed to save lesson');
            }

        } catch (error) {
            Alert.alert(
                'Error',
                error?.response?.data?.message || 'Something went wrong'
            );
        } finally {
            setModalLoading(false);
        }
    };

    //   /* 🔥 DELETE WHOLE CARD */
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
                            const response = await deleteSubjectLesson(classId)
                            console.log('deleteSubjectLesson------->>>>>>', response)
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('🎉 Success!', 'file deleted successfully', [{ text: 'OK' }]);
                                fetchSubjects()
                            } else {
                                console.log('something went wrong')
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


    const renderLessonItem = ({ item }) => (
        <View
            style={{
                backgroundColor: '#fff',
                marginHorizontal: 15,
                marginVertical: 8,
                borderRadius: 14,
                padding: 15,
                flexDirection: 'row',
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 6,
                elevation: 3,
            }}
        >

            {/* ICON / NUMBER */}
            <View
                style={{
                    width: 45,
                    height: 45,
                    borderRadius: 12,
                    backgroundColor: '#eef2ff',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12,
                }}
            >
                <Text style={{ fontSize: 20 }}>🏫</Text>
            </View>

            {/* CONTENT */}
            <View style={{ flex: 1 }}>

                {/* CLASS NAME */}
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: '700',
                        color: '#1e2937',
                    }}
                >
                    {item?.academicLevel}
                </Text>

                {/* SUBJECTS */}
                {item?.subjects?.map((sub, subIndex) => (
                    <View key={subIndex} style={{ marginTop: 10 }}>

                        <Text
                            style={{
                                fontSize: 15,
                                fontWeight: '600',
                                color: '#4f46e5',
                            }}
                        >
                            📘 {sub?.name}
                        </Text>

                        {/* LESSONS */}
                        {sub?.lessons?.map((lesson, lIndex) => (
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <Text
                                    key={lIndex}
                                    style={{
                                        fontSize: 14,
                                        color: '#475569',
                                        marginLeft: 10,
                                        marginTop: 4,
                                    }}
                                >
                                    • {lesson?.name}
                                </Text>
                                <TouchableOpacity onPress={() => handleDeleteCard(lesson._id)}>
                                    <Text style={styles.deleteText}>🗑️</Text>
                                </TouchableOpacity>
                            </View>
                        ))}

                    </View>
                ))}

            </View>

            {/* EDIT BUTTON */}
            {/* <TouchableOpacity
                style={{
                    padding: 8,
                    justifyContent: 'center',
                }}
            >
                <Text style={{ fontSize: 18 }}>✏️</Text>
            </TouchableOpacity> */}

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
                        📘 Manage Lessons
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Add lessons and course content
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

         

            <View style={styles.createButtonContainer}>
                <TouchableOpacity style={styles.createButton} onPress={openCreateModal}>
                    <Text style={styles.createButtonText}>+ Create New Lesson</Text>
                </TouchableOpacity>
            </View>

            {/* Lesson List (abhi empty hai) */}
            <FlatList
                data={lessonData}
                renderItem={renderLessonItem}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No lessons yet. Create a new one.</Text>
                }
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={() => { }} colors={['#5856D6']} />
                }
            />

            {/* ====================== MODAL ====================== */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>

                        <Text style={styles.modalTitle}>
                            {isEditing ? '✏️ Edit Lesson' : '📝 Create New Lesson'}
                        </Text>

                        {/* Class Picker - Bilkul tumhare style mein */}
                        <View style={styles.card}>
                            <Text style={styles.label}>Select Class</Text>
                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={selectedClass}
                                    onValueChange={(itemValue) => setSelectedClass(itemValue)}
                                    style={styles.picker}
                                >
                                    <Picker.Item label="Select Class" value="" />
                                    {classes.map((cls) => (
                                        <Picker.Item
                                            key={cls._id}
                                            label={cls.name || cls.className}
                                            value={cls._id}
                                        />
                                    ))}
                                </Picker>
                            </View>
                        </View>

                        {/* Subject Picker */}
                        <View style={styles.card}>
                            <Text style={styles.label}>Select Subject</Text>
                            <View style={styles.pickerContainer}>
                                <Picker
                                    selectedValue={selectedSubject}
                                    onValueChange={(itemValue) => setSelectedSubject(itemValue)}
                                    style={styles.picker}
                                >
                                    <Picker.Item label="Select Subject" value="" />
                                    {subjects.map((sub) => (
                                        <Picker.Item
                                            key={sub._id}
                                            label={sub.name || sub.subjectName}
                                            value={sub._id}
                                        />
                                    ))}
                                </Picker>
                            </View>
                        </View>

                        {/* Lesson Name */}
                        <View style={styles.card}>
                            <Text style={styles.label}>Lesson Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter lesson name"
                                value={lessonName}
                                onChangeText={setLessonName}
                                autoCapitalize="words"
                            />
                        </View>

                        {/* Description */}
                        <View style={styles.card}>
                            <Text style={styles.label}>Description (Optional)</Text>
                            <TextInput
                                style={[styles.input, styles.descriptionInput]}
                                placeholder="Write description here..."
                                value={description}
                                onChangeText={setDescription}
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                            />
                        </View>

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
                                onPress={handleSubmit}
                                disabled={modalLoading}
                            >
                                {modalLoading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.submitButtonText}>
                                        {isEditing ? 'Update Lesson' : 'Create Lesson'}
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
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
    },
    backButtonText: { fontSize: 28, color: '#1e2937' },
    headerTitle: { fontSize: 22, fontWeight: '700', color: '#1e2937' },

    createButtonContainer: { padding: 16 },
    createButton: {
        backgroundColor: '#4F46E5',
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    createButtonText: { color: '#fff', fontSize: 17, fontWeight: '600' },

    card: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 8,
    },
    pickerContainer: {
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        overflow: 'hidden',
    },
    picker: {
        height: 55,
        color: '#1e2937',
    },

    input: {
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        padding: 16,
        fontSize: 17,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    descriptionInput: {
        height: 130,
        paddingTop: 16,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#ffffff',
        width: '90%',
        borderRadius: 24,
        padding: 24,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1e2937',
        textAlign: 'center',
        marginBottom: 24,
    },
    modalButtonContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
    },
    submitButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: '#5856D6',
        alignItems: 'center',
    },
    cancelButtonText: { color: '#475569', fontSize: 16, fontWeight: '600' },
    submitButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

    lessonCard: { /* list card style */ },
    numberContainer: { /* ... */ },
    lessonNameText: { fontSize: 19, fontWeight: '600' },
    emptyText: { textAlign: 'center', marginTop: 100, color: '#64748b', fontSize: 16 },
    topHeader: {
        backgroundColor: '#4F46E5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 12,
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

export default LessonManager;