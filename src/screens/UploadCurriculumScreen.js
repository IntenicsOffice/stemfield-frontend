import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    ScrollView,
    TextInput,
    Alert,
    ActivityIndicator,
    StatusBar,
    StyleSheet
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { pick } from '@react-native-documents/picker';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { getClass } from '../../controller/CommonController';


export default function UploadCurriculumScreen() {
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [classes, setClasses] = useState([]);
    
    // Dummy Classes
    // const classes = [
    //     { label: 'Select Class', value: '' },
    //     { label: 'Class 1', value: '1' },
    //     { label: 'Class 2', value: '2' },
    //     { label: 'Class 3', value: '3' },
    // ];
    useFocusEffect(
            React.useCallback(() => {
                fetchClasses()
            }, [])
        );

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

    const pickFile = async () => {
        try {
            const response = await pick({
                type: [
                    'application/pdf',
                    'application/vnd.ms-excel',
                    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                ],
                allowMultiSelection: false,
            });

            if (response?.length > 0) {
                setSelectedFile(response[0]);
            }

        } catch (err) {
            console.log(err);
        }
    };

    const handleUpload = async () => {

        if (!selectedClass) {
            Alert.alert('Error', 'Please select class');
            return;
        }

        if (!selectedFile) {
            Alert.alert('Error', 'Please upload file');
            return;
        }

        try {

            setUploading(true);

            const formData = new FormData();

            formData.append('classId', selectedClass);

            formData.append('file', {
                uri: selectedFile.uri,
                name: selectedFile.name,
                type: selectedFile.type,
            });

            console.log('FORM DATA', formData);

            // API CALL HERE

            setTimeout(() => {
                setUploading(false);

                Alert.alert(
                    'Success ✅',
                    'Curriculum uploaded successfully'
                );

                setModalVisible(false);
                setSelectedClass('');
                setSelectedFile(null);

            }, 2000);

        } catch (error) {
            setUploading(false);
            Alert.alert('Error', 'Upload failed');
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>

            <StatusBar
                backgroundColor="#4F46E5"
                barStyle="light-content"
            />

            <View style={styles.topHeaderr}>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtnn}>

                    <Text style={styles.backTextt}>
                        ←
                    </Text>

                </TouchableOpacity>

                <View style={{ alignItems: 'center' }}>

                    <Text style={styles.topHeaderTextt}>
                        📚 Curriculum Manager
                    </Text>

                    <Text style={styles.headerSubtitlee}>
                        Upload class curriculum files
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

            {/* BUTTON */}
            <View style={{ padding: 20 }}>

                <TouchableOpacity
                    style={styles.uploadMainBtn}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.uploadMainBtnText}>
                        📤 Upload Curriculum
                    </Text>
                </TouchableOpacity>

            </View>

            {/* MODAL */}
            <Modal
                visible={modalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >

                <View style={styles.modalOverlay}>

                    <View style={styles.modalContainer}>

                        {/* HEADER */}
                        <View style={styles.modalHeader}>

                            <Text style={styles.modalTitle}>
                                📚 Upload Curriculum
                            </Text>

                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={{ fontSize: 22 }}>
                                    ❌
                                </Text>
                            </TouchableOpacity>

                        </View>

                        <ScrollView
                            showsVerticalScrollIndicator={false}
                        >

                            <Text style={styles.subText}>
                                Upload PDF or Excel curriculum file
                            </Text>

                            {/* CLASS */}
                            <View style={styles.card}>

                                <Text style={styles.label}>
                                    🏫 Select Class
                                </Text>

                                <View style={styles.pickerContainer}>

                                    <Picker
                                        selectedValue={selectedClass}
                                        onValueChange={(val) => setSelectedClass(val)}
                                    >

                                        {classes?.map((item) => (
                                            <Picker.Item
                                                key={item.value}
                                                label={item.label}
                                                value={item.value}
                                            />
                                        ))}

                                    </Picker>

                                </View>

                            </View>

                            {/* FILE */}
                            <View style={styles.card}>

                                <Text style={styles.label}>
                                    📎 Upload File
                                </Text>

                                <TouchableOpacity
                                    style={styles.uploadArea}
                                    onPress={pickFile}
                                >

                                    <Text style={{ fontSize: 45 }}>
                                        📂
                                    </Text>

                                    <Text style={styles.uploadText}>
                                        {selectedFile
                                            ? 'Change File'
                                            : 'Select PDF / Excel File'}
                                    </Text>

                                    <Text style={styles.uploadSubText}>
                                        PDF, XLS, XLSX Supported
                                    </Text>

                                </TouchableOpacity>

                                {selectedFile && (

                                    <View style={styles.fileInfo}>

                                        <Text style={styles.fileName}>
                                            ✅ {selectedFile.name}
                                        </Text>

                                    </View>

                                )}

                            </View>

                            {/* BUTTON */}
                            <TouchableOpacity
                                style={styles.submitBtn}
                                onPress={handleUpload}
                            >

                                {uploading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.submitBtnText}>
                                        🚀 Upload Curriculum
                                    </Text>
                                )}

                            </TouchableOpacity>

                        </ScrollView>

                    </View>

                </View>

            </Modal>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    topHeader: {
        backgroundColor: '#4F46E5',
        paddingTop: 25,
        paddingBottom: 25,
        alignItems: 'center',
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28
    },

    topHeaderText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '800'
    },

    headerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        marginTop: 5,
        fontSize: 13
    },

    uploadMainBtn: {
        backgroundColor: '#6366f1',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: '#6366f1',
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },

    uploadMainBtnText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700'
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        padding: 15
    },

    modalContainer: {
        backgroundColor: '#fff',
        borderRadius: 22,
        padding: 18,
        maxHeight: '90%'
    },

    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0f172a'
    },

    subText: {
        textAlign: 'center',
        color: '#64748b',
        marginBottom: 25
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginBottom: 20,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 10,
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

    uploadArea: {
        borderWidth: 2,
        borderColor: '#c7d2fe',
        borderStyle: 'dashed',
        borderRadius: 20,
        paddingVertical: 45,
        alignItems: 'center',
        backgroundColor: '#eef2ff',
    },

    uploadText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4F46E5',
        marginTop: 10
    },

    uploadSubText: {
        fontSize: 13,
        color: '#64748b',
        marginTop: 6
    },

    fileInfo: {
        marginTop: 15,
        padding: 14,
        backgroundColor: '#f8fafc',
        borderRadius: 14,
    },

    fileName: {
        color: '#0f172a',
        fontWeight: '600'
    },

    submitBtn: {
        backgroundColor: '#10b981',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
        shadowColor: '#10b981',
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },

    submitBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700'
    },
    topHeaderr: {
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

    backBtnn: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center'
    },

    backTextt: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
        top: -3
    },

    topHeaderTextt: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '800'
    },

    headerSubtitlee: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        marginTop: 4
    },

});