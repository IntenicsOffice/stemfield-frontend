import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Alert,
    ActivityIndicator,
    Modal,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pick } from '@react-native-documents/picker';
import { Picker } from '@react-native-picker/picker';
import { getAllSubjects, getClass, getLessionsBySubject, getLessonData, getSubjectsByClass, postClassLession } from '../../controller/CommonController';
import { useNavigation, useFocusEffect } from '@react-navigation/native';


export default function UploadLessonScreen() {
    const navigation = useNavigation();
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [selectedLesson, setSelectedLesson] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [subjects, setSubjects] = useState([]);
    const [lessonData, setLessonData] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [lessonDataFromAPI, setLessonDataFromAPI] = useState(false);
    const [viewClass, setViewClass] = useState('');
    const [viewSubject, setViewSubject] = useState('');
    const [viewLesson, setViewLesson] = useState('');


    useFocusEffect(
        React.useCallback(() => {
            fetchClasses()
            fetchLessonData()
        }, [])
    );


    const fetchLessonData = async () => {
        try {
            const response = await getLessonData();
            if (response?.status === 200) {
                setLessonDataFromAPI(response.data)
            } else {

            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load data');
        }
    };

    const fetchLessonsById = async (subId) => {
        try {
            console.log('fetchLessonsById', subId)
            const classIdToUse = selectedClass || viewClass
            console.log('selectedClass,viewClass', selectedClass, viewClass)
            const response = await getLessionsBySubject(classIdToUse, subId);
            if (response?.status === 200) {
                const formattedlesson = [
                    { label: 'Select Lesson', value: '' },
                    ...response?.data.map((item) => ({
                        label: item.name,
                        value: item._id
                    }))
                ];
                setLessonData(formattedlesson)
            } else {

            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load subjects');
        }
    };

    // const fetchSubjects = async () => {
    //     try {
    //         const response = await getAllSubjects();
    //         if (response?.status === 200) {
    //             const formattedClasses = [
    //                 { label: 'Select Subject', value: '' },
    //                 ...response?.data.map((item) => ({
    //                     label: item.name,
    //                     value: item._id
    //                 }))
    //             ];
    //             setSubjects(formattedClasses);
    //         } else {
    //             setSubjects([]);
    //         }
    //     } catch (err) {
    //         Alert.alert('Error', 'Failed to load subjects');
    //         setSubjects([]);
    //     }
    // };


    /* 🔥 FETCH SUBJECTS */
    const fetchSubjects = async (id) => {
        setLoading(true);
        try {
            const response = await getSubjectsByClass(id);
            console.log('getSubjectsByClass**************++++++++++++++', response);
            if (response?.status === 200) {
                const formattedClasses = [
                    { label: 'Select Subject', value: '' },
                    ...response?.data.subjects.map((item) => ({
                        label: item.name,
                        value: item.id
                    }))
                ];
                setSubjects(formattedClasses);

            } else {
                setSubjects([]);
                Alert.alert('Error', response?.message || 'Failed to load subjects');
            }
        } catch (error) {
            console.log('fetchSubjects error:', error);
            setSubjects([]);
            Alert.alert('Error', 'Something went wrong while fetching subjects');
        } finally {
            setLoading(false);
        }
    };



    const fetchClasses = async () => {
        setLoading(true);
        try {
            const response = await getClass();
            if (response?.status == '200') {
                const formattedClasses = [
                    { label: 'Select Class', value: '' },
                    ...response?.data.map((item) => ({
                        label: item.name,
                        value: item._id
                    }))
                ];

                setClasses(formattedClasses);
            } else {
                throw new Error(response?.message || 'Failed to fetch lessons');
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load study materials');
        } finally {
            setLoading(false);
        }
    };


    const pickPDF = async () => {
        try {
            const response = await pick({
                type: [
                    'application/pdf',
                    'image/*',
                    'video/*',
                    'application/vnd.ms-powerpoint',
                    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                ],
                allowMultiSelection: false,
            });

            if (response?.length > 0) {
                const file = response[0];
                console.log('file++++++++', file)
                console.log('✅ File selected:', file.name, '| Type:', file.type);
                setSelectedFile(file);
            }
        } catch (err) {
            const msg = String(err?.message || err).toLowerCase();

            if (msg.includes('cancel') || msg.includes('user cancelled')) {
                console.log('User cancelled file picker');
                return;
            }

            console.error('Document pick error:', err);
            Alert.alert('Error', 'Failed to pick file. Please try again.');
        }
    };


    const handleUpload = async () => {
        if (!selectedClass) {
            Alert.alert('Error', 'Please select a class');
            return;
        }
        if (!title.trim()) {
            Alert.alert('Error', 'Please enter lesson title');
            return;
        }
        if (!selectedFile) {
            Alert.alert('Error', 'Please select a PDF file');
            return;
        }

        if (!selectedLesson) {
            Alert.alert('Error', 'Please select Lesson first');
            return;
        }

        if (!selectedSubject) {
            Alert.alert('Error', 'Please select subject');
            return;
        }

        setUploading(true);

        try {
            const formData = new FormData();
            formData.append('academicLevel', selectedClass);
            formData.append('lesson', selectedLesson);
            formData.append('subject', selectedSubject);
            formData.append('title', title.trim());
            formData.append('description', description.trim() || '');
            formData.append('file', {
                uri: selectedFile.uri,
                name: selectedFile.name,
                type: selectedFile.type || 'application/pdf',
            });

            const response = await postClassLession(formData);
            if (response.status === 201) {
                Alert.alert('Success ✅', 'Lesson uploaded successfully!', [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack()
                    }
                ]);
                setSelectedClass('')
                setTitle('')
                setDescription('')
                setSelectedFile(null)

            } else {
                Alert.alert('Alert', response.message);
            }
        } catch (error) {
            console.error('Upload error:', error);
            Alert.alert('Upload Failed', 'Something went wrong. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>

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
                        📤 Upload Lesson
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Upload and manage lessons
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

          


            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginHorizontal: 20,
                marginTop: 20
            }}>

                <TouchableOpacity
                    style={{
                        flex: 1,
                        backgroundColor: '#6366f1',
                        paddingVertical: 14,
                        borderRadius: 14,
                        alignItems: 'center',
                        shadowColor: '#6366f1',
                        shadowOpacity: 0.3,
                        shadowRadius: 10,
                        elevation: 8,
                        marginRight: 10
                    }}
                    onPress={() => {
                        setModalVisible(true)
                        setSelectedClass('')
                        setTitle('')
                        setDescription('')
                        setSelectedLesson('')
                        setSelectedSubject('')
                        setViewClass('')
                        setViewSubject('')
                        setViewLesson('')
                    }}
                >
                    <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
                        📤 Upload Info
                    </Text>
                </TouchableOpacity>

            </View>

            <View style={{
                backgroundColor: '#ffffff',
                margin: 20,
                borderRadius: 20,
                padding: 18,
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 15,
                elevation: 8
            }}>

                <Text style={{
                    fontSize: 18,
                    fontWeight: '700',
                    color: '#0f172a',
                    marginBottom: 15,
                    textAlign: 'center'
                }}>
                    📊 View Lesson Data
                </Text>

                {/* CLASS */}
                <Text style={{ fontWeight: '600', marginBottom: 5 }}>🏫 Select Class</Text>
                <View style={{
                    borderWidth: 1,
                    borderColor: '#e2e8f0',
                    borderRadius: 12,
                    marginBottom: 12,
                    overflow: 'hidden'
                }}>
                    <Picker
                        selectedValue={viewClass}
                        onValueChange={(val) => {
                            setViewClass(val)
                            fetchSubjects(val)
                        }}
                    >
                        {classes?.map((cls) => (
                            <Picker.Item key={cls.value} label={cls.label} value={cls.value} />
                        ))}
                    </Picker>
                </View>

                {/* SUBJECT */}
                <Text style={{ fontWeight: '600', marginBottom: 5 }}>📘 Select Subject</Text>
                <View style={{
                    borderWidth: 1,
                    borderColor: '#e2e8f0',
                    borderRadius: 12,
                    marginBottom: 12,
                    overflow: 'hidden'
                }}>
                    <Picker
                        selectedValue={viewSubject}
                        onValueChange={(val) => {
                            setViewSubject(val)
                            fetchLessonsById(val)
                        }}
                    >
                        {subjects?.map((sub) => (
                            <Picker.Item key={sub.value} label={sub.label} value={sub.value} />
                        ))}
                    </Picker>
                </View>

                {/* LESSON */}
                <Text style={{ fontWeight: '600', marginBottom: 5 }}>📖 Select Lesson</Text>
                <View style={{
                    borderWidth: 1,
                    borderColor: '#e2e8f0',
                    borderRadius: 12,
                    marginBottom: 15,
                    overflow: 'hidden'
                }}>
                    <Picker
                        selectedValue={viewLesson}
                        onValueChange={(val) => setViewLesson(val)}
                    >
                        {lessonData?.map((lsn) => (
                            <Picker.Item key={lsn.value} label={lsn.label} value={lsn.value} />
                        ))}
                    </Picker>
                </View>

                {/* BUTTON */}
                <TouchableOpacity
                    onPress={() => {
                        if (!viewClass || !viewSubject || !viewLesson) {
                            Alert.alert('Error', 'Please select all fields');
                            return;
                        }

                        navigation.navigate('SingleLesson', {
                            classId: viewClass,
                            subjectId: viewSubject,
                            lessonId: viewLesson
                        });
                    }}
                    style={{
                        backgroundColor: '#6366f1',
                        padding: 14,
                        borderRadius: 12,
                        alignItems: 'center',
                        shadowColor: '#6366f1',
                        shadowOpacity: 0.3,
                        shadowRadius: 10,
                        elevation: 6
                    }}
                >
                    <Text style={{
                        color: '#fff',
                        fontWeight: '700',
                        fontSize: 16
                    }}>
                        🔍 View Data
                    </Text>
                </TouchableOpacity>

            </View>




            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: 'rgba(0,0,0,0.6)',
                    justifyContent: 'center'
                }}>
                    <View style={{
                        backgroundColor: '#fff',
                        margin: 15,
                        borderRadius: 20,
                        padding: 15,
                        maxHeight: '90%'
                    }}>

                        {/* HEADER */}
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 10
                        }}>
                            <Text style={{ fontSize: 18, fontWeight: '700' }}>
                                📚 Upload Lesson
                            </Text>

                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={{ fontSize: 20 }}>❌</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>

                            <Text style={styles.subHeader}>
                                Add study material for a class
                            </Text>

                            {/* CLASS */}
                            <View style={styles.card}>
                                <Text style={styles.label}>🏫 Select Class</Text>
                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={selectedClass}
                                        onValueChange={(val) => {
                                            setSelectedClass(val)
                                            fetchSubjects(val)
                                        }}
                                    >
                                        {classes?.map((cls) => (
                                            <Picker.Item key={cls.value} label={cls.label} value={cls.value} />
                                        ))}
                                    </Picker>
                                </View>
                            </View>

                            {/* SUBJECT */}
                            <View style={styles.card}>
                                <Text style={styles.label}>📘 Select Subject</Text>
                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={selectedSubject}
                                        onValueChange={(val) => {
                                            setSelectedSubject(val);
                                            fetchLessonsById(val);
                                        }}
                                    >
                                        {subjects?.map((cls) => (
                                            <Picker.Item key={cls.value} label={cls.label} value={cls.value} />
                                        ))}
                                    </Picker>
                                </View>
                            </View>

                            {/* LESSON */}
                            <View style={styles.card}>
                                <Text style={styles.label}>📖 Select Lesson</Text>
                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={selectedLesson}
                                        onValueChange={(val) => setSelectedLesson(val)}
                                    >
                                        {lessonData?.map((cls) => (
                                            <Picker.Item key={cls.value} label={cls.label} value={cls.value} />
                                        ))}
                                    </Picker>
                                </View>
                            </View>

                            {/* TITLE */}
                            <View style={styles.card}>
                                <Text style={styles.label}>📝 Lesson Title</Text>
                                <TextInput
                                    style={styles.input}
                                    value={title}
                                    onChangeText={setTitle}
                                    placeholder="Enter lesson title"
                                />
                            </View>

                            {/* DESCRIPTION */}
                            <View style={styles.card}>
                                <Text style={styles.label}>📄 Description</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                />
                            </View>

                            {/* FILE */}
                            <View style={styles.card}>
                                <Text style={styles.label}>📎 Upload File</Text>

                                <TouchableOpacity
                                    style={styles.uploadArea}
                                    onPress={pickPDF}
                                >
                                    <Text style={{ fontSize: 40 }}>📂</Text>
                                    <Text style={{ fontWeight: '600', marginTop: 5 }}>
                                        {selectedFile ? 'Change File' : 'Select File'}
                                    </Text>
                                </TouchableOpacity>

                                {selectedFile && (
                                    <Text style={{ marginTop: 10 }}>
                                        ✅ {selectedFile.name}
                                    </Text>
                                )}
                            </View>

                            {/* SUBMIT */}
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#10b981',
                                    padding: 16,
                                    borderRadius: 12,
                                    alignItems: 'center',
                                    marginTop: 10
                                }}
                                onPress={async () => {
                                    await handleUpload();
                                    setModalVisible(false);
                                }}
                            >
                                {uploading
                                    ? <ActivityIndicator color="#fff" />
                                    : <Text style={{ color: '#fff', fontWeight: '700' }}>
                                        🚀 Upload
                                    </Text>
                                }
                            </TouchableOpacity>

                        </ScrollView>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        backgroundColor: '#ffffff',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    backButton: {
        paddingVertical: 6,
        paddingHorizontal: 8,
    },
    // backText: {
    //     fontSize: 17,
    //     color: '#0ea5e9',
    //     fontWeight: '600',
    // },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1e2937',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40
    },
    subHeader: {
        fontSize: 16,
        color: '#64748b',
        marginBottom: 30,
        textAlign: 'center'
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 15,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    label: {
        fontSize: 15.5,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 10
    },
    pickerContainer: {
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderRadius: 16,
        backgroundColor: '#f8fafc',
        overflow: 'hidden',
    },
    picker: {
        height: 55,
        color: '#1e2937'
    },
    input: {
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        paddingHorizontal: 18,
        paddingVertical: 16,
        fontSize: 16.5,
        color: '#1e2937',
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top'
    },
    uploadArea: {
        borderWidth: 2,
        borderColor: '#bae6fd',
        borderStyle: 'dashed',
        borderRadius: 20,
        paddingVertical: 50,
        alignItems: 'center',
        backgroundColor: '#f0f9ff',
    },
    uploadIcon: {
        fontSize: 48,
        marginBottom: 12
    },
    uploadText: {
        fontSize: 17.5,
        fontWeight: '600',
        color: '#0ea5e9'
    },
    uploadSubText: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 6,
        textAlign: 'center'
    },
    fileInfo: {
        marginTop: 16,
        padding: 16,
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    fileName: {
        fontSize: 15.5,
        fontWeight: '500',
        color: '#1e2937'
    },
    fileSize: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 4
    },
    uploadButton: {
        backgroundColor: '#10b981',
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 20,
    },
    buttonDisabled: {
        backgroundColor: '#94a3b8'
    },
    uploadButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700'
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