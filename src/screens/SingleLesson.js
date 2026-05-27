import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Alert,
    StyleSheet,
    StatusBar,
    TextInput,
    Modal,
    Image,
    ActivityIndicator
} from 'react-native';
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import { deleteLessonFile, deleteLessonTopic, getLessonMaterials, updateLessonData } from '../../controller/CommonController';
import Config from 'react-native-config';
import Video from 'react-native-video';

export default function SingleLesson() {

    const route = useRoute();
    const navigation = useNavigation();
    const { classId, subjectId, lessonId } = route.params || {};
    const [lessonData, setLessonData] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDesc, setEditDesc] = useState('');
    const [previewVisible, setPreviewVisible] = useState(false);
    const [previewFile, setPreviewFile] = useState(null);
    const [loadingAssign, setLoadingAssign] = useState(false);


    const fetchLessonData = async () => {
        try {
            const response = await getLessonMaterials(classId, subjectId, lessonId);
            if (response?.status === 200) {
                setLessonData(response?.data || []);
            } else {
                setLessonData([]);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load data');
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchLessonData();
        }, [])
    );

    const openPreview = (file) => {
        setPreviewFile(file);
        setPreviewVisible(true);
    };

    const getEmoji = (type) => {
        if (type === 'video') return '🎥';
        if (type === 'image') return '🖼️';
        if (type === 'pdf') return '📕';
        return '📄';
    };

    const startEditing = (mat) => {
        setEditingId(mat._id);
        setEditTitle(mat.title);
        setEditDesc(mat.description);
    };

    const handleSave = async (materialId) => {
        setLoadingAssign(true);
        try {
            const payload = {
                title: editTitle,
                description: editDesc
            };
            const response = await updateLessonData(materialId, payload);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('🎉 Success!', 'Subject assigned successfully', [{ text: 'OK' }]);
                setEditingId(null)
                fetchLessonData()

            } else {
                Alert.alert('Error', response?.data?.message || 'Failed to assign subject');
            }
        } catch (error) {
            console.log('Assign error:', error);
            Alert.alert('Error', 'Failed to assign role. Please try again.');
        } finally {
            setLoadingAssign(false);
        }

    };

    const deleteFile = (materialId) => {
        Alert.alert(
            'Delete File',
            'Are you sure you want to delete this file?',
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
                            const response = await deleteLessonFile(materialId)
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('🎉 Success!', 'file deleted successfully', [{ text: 'OK' }]);
                                fetchLessonData()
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

    const deleteMaterial = (materialId) => {
        Alert.alert(
            'Delete Material',
            'This will remove the entire material. Continue?',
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
                            const response = await deleteLessonTopic(materialId)
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('🎉 Success!', 'topic deleted successfully', [{ text: 'OK' }]);
                                fetchLessonData()
                            } else {
                                console.log('something went wrong')
                            }
                            deleteLessonTopic

                        } catch (error) {
                            console.log(error);
                            Alert.alert('Error', 'Material delete failed');
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#f8fafc' }}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={{ ...styles.backText, top: -1 }}>⬅️</Text>
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Lesson</Text>

                <TouchableOpacity onPress={fetchLessonData}>
                    <Text style={{ fontSize: 18 }}>🔄</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16 }}>

                {lessonData.map((item) => (

                    <View key={item.lesson}>

                        <Text style={styles.mainTitle}>
                            🎓 {item.academicLevel} | 📘 {item.subject}
                        </Text>

                        <Text style={styles.lessonTitle}>
                            📖 {item.lesson}
                        </Text>

                        {item.materials.map((mat, index) => {

                            const isEditing = editingId === mat._id;

                            return (
                                <View key={mat._id} style={styles.card}>

                                    <TouchableOpacity
                                        onPress={() => deleteMaterial(mat._id)}
                                        style={styles.deleteCardBtn}
                                    >
                                        <Text>🗑️</Text>
                                    </TouchableOpacity>

                                    {isEditing ? (
                                        <>
                                            <TextInput
                                                value={editTitle}
                                                onChangeText={setEditTitle}
                                                style={{ ...styles.input, marginTop: 20 }}
                                            />

                                            <TextInput
                                                value={editDesc}
                                                onChangeText={setEditDesc}
                                                multiline={true}
                                                textAlignVertical="top"
                                                placeholder="Enter description..."
                                                style={{
                                                    borderWidth: 1,
                                                    borderColor: '#ccc',
                                                    borderRadius: 8,
                                                    padding: 10,
                                                    minHeight: 100,
                                                }}
                                            />
                                            <TouchableOpacity
                                                onPress={() => handleSave(mat._id)}
                                                disabled={loadingAssign}
                                                style={{
                                                    ...styles.saveBtn,
                                                    marginTop: 10,
                                                    opacity: loadingAssign ? 0.7 : 1
                                                }}
                                            >
                                                {loadingAssign ? (
                                                    <ActivityIndicator color="#fff" />
                                                ) : (
                                                    <Text style={{ color: '#fff' }}>Save</Text>
                                                )}
                                            </TouchableOpacity>
                                        </>
                                    ) : (

                                        <>
                                            <Text style={styles.cardTitle}>
                                                {index + 1} - 📚 {mat.title}
                                            </Text>

                                            <Text style={{ ...styles.cardDesc, marginTop: 6 }}>
                                                📝 Description - {mat.description}
                                            </Text>



                                            <TouchableOpacity
                                                onPress={() => startEditing(mat)}
                                                style={{ alignSelf: 'flex-end', marginTop: 8 }}
                                            >
                                                <Text style={{ color: '#6366f1', fontWeight: '600' }}>
                                                    ✏️ Edit
                                                </Text>
                                            </TouchableOpacity>
                                        </>
                                    )}

                                    {mat.files.map((file) => (

                                        <TouchableOpacity
                                            key={file._id}
                                            onPress={() => openPreview(file)}
                                            style={styles.fileRow}
                                        >
                                            <Text>{getEmoji(file.type)}</Text>

                                            <Text numberOfLines={1} style={{ flex: 1, marginLeft: 6 }}>
                                                {file.originalName}
                                            </Text>

                                            <TouchableOpacity
                                                onPress={() => {
                                                    deleteFile(file._id)
                                                }}
                                            >
                                                <Text style={{ color: 'red' }}>🗑️</Text>
                                            </TouchableOpacity>
                                        </TouchableOpacity>
                                    ))}

                                </View>
                            );
                        })}

                    </View>
                ))}

            </ScrollView>

            <Modal visible={previewVisible} transparent>
                <View style={styles.modalContainer}>

                    <TouchableOpacity
                        onPress={() => setPreviewVisible(false)}
                        style={styles.closeBtn}
                    >
                        <Text style={{ color: '#fff' }}>❌</Text>
                    </TouchableOpacity>

                    {previewFile?.type === 'image' && (
                        <Image
                            source={{ uri: Config.IMAGE_URL + previewFile.file }}
                            style={{ width: '100%', height: 300 }}
                            resizeMode="contain"
                        />
                    )}

                    {previewFile?.type === 'video' && (
                        <Video
                            source={{ uri: Config.IMAGE_URL + previewFile.file }}
                            style={{ width: '100%', height: 300 }}
                            controls
                        />
                    )}

                    {previewFile?.type === 'pdf' && (
                        <Text style={{ color: '#fff' }}>
                            PDF preview not supported here
                        </Text>
                    )}

                </View>
            </Modal>

        </View>
    );
}

const styles = StyleSheet.create({

    header: {
        backgroundColor: '#fff',
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    backText: {
        fontSize: 18
    },

    headerTitle: {
        fontWeight: '700',
        fontSize: 18
    },

    mainTitle: {
        fontWeight: '700',
        marginBottom: 5
    },

    lessonTitle: {
        color: '#6366f1',
        marginBottom: 10
    },

    card: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 16,
        marginBottom: 12
    },

    deleteCardBtn: {
        position: 'absolute',
        top: 10,
        right: 10
    },

    cardTitle: {
        fontWeight: '700'
    },

    cardDesc: {
        color: '#64748b',
        marginBottom: 8
    },

    fileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f1f5f9',
        padding: 10,
        borderRadius: 10,
        marginTop: 6
    },

    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 8,
        padding: 8,
        borderRadius: 8
    },

    saveBtn: {
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center'
    },

    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.9)',
        justifyContent: 'center'
    },

    closeBtn: {
        position: 'absolute',
        top: 50,
        right: 20,
        zIndex: 10
    }

});