import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Alert,
    ActivityIndicator,
    Image,
    StatusBar,
    Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { getLessonMaterials } from '../../controller/CommonController';
import Video from 'react-native-video';
import { WebView } from 'react-native-webview';
import Pdf from 'react-native-pdf';
import Config from 'react-native-config';


export default function LessonDetailScreen() {
    const route = useRoute();
    const navigation = useNavigation();
    const { lesson, classId, subjectId } = route.params || {};
    const [lessonData, setLessonData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [docxModalVisible, setDocxModalVisible] = useState(false);

   

    useFocusEffect(
        React.useCallback(() => {
            fetchLessonData();
        }, [])
    );

    const handleFileOpen = (fileObj, uri) => {
        console.log('File Opened:', fileObj, uri);
        setSelectedFile({
            uri,
            type: fileObj.type,
        });
        setModalVisible(true);
    };

    const fetchLessonData = async () => {
        setLoading(true);
        try {
            const response = await getLessonMaterials(classId, subjectId, lesson);
            console.log('Lesson Materials Response:', response);
            if (response?.status === 200) {
                setLessonData(response?.data || []);
            } else {
                setLessonData([]);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load data');
        } finally {
            setLoading(false);
        }
    };



    const mainData = lessonData?.[0];
    const materials = mainData?.materials || [];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f1f5f9' }}>
            <View
                style={{
                    backgroundColor: '#4F46E5',
                    paddingHorizontal: 10,
                    borderBottomLeftRadius: 25,
                    borderBottomRightRadius: 25,
                    paddingVertical: 12
                }}>

                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >

                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={{
                            width: 38,
                            height: 38,
                            borderRadius: 19,
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>

                        <Text style={{
                            color: '#fff',
                            fontSize: 22,
                            fontWeight: '700',
                            top: -3
                        }}>
                            ←
                        </Text>

                    </TouchableOpacity>


                    <View style={{ alignItems: 'center', }}>
                        <Text style={{ fontSize: 18, color: '#fff', fontWeight: '700' }}>
                            {`📘 ${mainData?.subject || 'Subject'} | 🎓 ${mainData?.academicLevel || 'Level'}`}
                        </Text>

                        <Text style={{ fontSize: 15, color: '#fff', marginTop: 4 }}>
                            📖 {mainData?.lesson || lesson?.title}
                        </Text>
                    </View>

                    <TouchableOpacity
                        // onPress={fetchLessons}
                        style={{
                            width: 38,
                            height: 38,
                            borderRadius: 19,
                            backgroundColor: 'rgba(255,255,255,0.2)',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                        <Text style={{
                            color: '#fff',
                            fontSize: 22,
                            fontWeight: '700',
                        }}>
                            ↻
                        </Text>
                    </TouchableOpacity>
                </View>


            </View>

            <ScrollView contentContainerStyle={{ padding: 15 }}>

                {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

                {materials.length === 0 && !loading && (
                    <Text style={{ textAlign: 'center', marginTop: 20 }}>
                        No materials available
                    </Text>
                )}



                {materials.map((item, index) => (
                    <View
                        key={item._id}
                        style={{
                            backgroundColor: '#fff',
                            borderRadius: 16,
                            padding: 14,
                            marginBottom: 15,
                            elevation: 3,
                        }}
                    >

                        {/* 🔢 NUMBER + TITLE */}
                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                textAlign: 'center',
                                marginBottom: 6,
                            }}
                        >
                            {index + 1}. 📝 {item.title}
                        </Text>

                        {/* DESCRIPTION */}
                        <Text
                            style={{
                                fontSize: 13,
                                color: '#64748b',
                                textAlign: 'center',
                                marginBottom: 10,
                            }}
                        >
                            {item.description}
                        </Text>

                        {/* FILES */}
                        {item.files?.length > 0 ? (
                            item.files.map((fileObj, i) => {
                                const cleanPath = fileObj.file.replace(/\\/g, '/');
                                const uri = `${Config.IMAGE_URL}${cleanPath}`;
                                return (
                                    <TouchableOpacity
                                        key={fileObj._id || i}
                                        onPress={() => handleFileOpen(fileObj, uri)}
                                        activeOpacity={0.85}
                                        style={{ marginBottom: 10 }}>

                                        {/* IMAGE */}
                                        {fileObj.type === 'image' && (
                                            <Image
                                                source={{ uri }}
                                                style={{
                                                    width: '100%',
                                                    height: 180,
                                                    borderRadius: 12,
                                                }}
                                                resizeMode="cover"
                                            />
                                        )}

                                        {/* VIDEO */}
                                        {fileObj.type == 'video' && (
                                        
                                            <View
                                                style={{
                                                    height: 180,
                                                    borderRadius: 12,
                                                    backgroundColor: '#000',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Text style={{ fontSize: 32, color: '#fff' }}>▶️</Text>
                                                <Text style={{ color: '#fff', marginTop: 5 }}>
                                                    Play Video
                                                </Text>
                                            </View>
                                        )}

                                        {/* PDF / OTHER */}
                                        {(fileObj.extension == 'pdf' || fileObj.extension == 'docx') && (
                                            <View
                                                style={{
                                                    padding: 12,
                                                    backgroundColor: '#e2e8f0',
                                                    borderRadius: 10,
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Text>📄 Open File</Text>
                                            </View>
                                        )}

                                    </TouchableOpacity>
                                );
                            })
                        ) : (
                            <Text style={{ textAlign: 'center', color: '#94a3b8' }}>
                                No files available
                            </Text>
                        )}
                    </View>
                ))}

                <Modal visible={modalVisible} transparent={true}>
                    <View
                        style={{
                            flex: 1,
                            backgroundColor: '#fff',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >

                        {/* ❌ CLOSE */}
                        <TouchableOpacity
                            onPress={() => {
                                setModalVisible(false)
                            }}
                            style={{
                                position: 'absolute',
                                top: 40,
                                right: 20,
                                zIndex: 10,
                            }}>
                            <Text style={{ color: '#fff', fontSize: 20 }}>❌</Text>
                        </TouchableOpacity>

                        {selectedFile?.type == 'doc' && (
                            <View
                                style={{
                                    width: '95%',
                                    padding: 20,
                                    backgroundColor: '#fff',
                                    alignItems: 'center',
                                    top: 150,
                                    zIndex: 100
                                }}
                            >
                                <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 10 }}>
                                    📄 File Ready
                                </Text>

                                <Text style={{ textAlign: 'center', color: '#555', marginBottom: 20 }}>
                                    ✅ File has been downloaded
                                    You can open it now
                                </Text>
                            </View>
                        )}

                        {/* IMAGE */}
                        {selectedFile?.type == 'image' && (
                            <View
                                style={{
                                    width: '100%',
                                    height: '80%',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <Image
                                    source={{ uri: selectedFile.uri }}
                                    style={{
                                        width: '95%',
                                        height: '95%',
                                        borderRadius: 12,
                                    }}
                                    resizeMode="contain"
                                />
                            </View>
                        )}

                        {/* VIDEO */}
                        {selectedFile?.type == 'video' && (
                            <Video
                                source={{ uri: selectedFile.uri }}
                                style={{
                                    width: '95%',
                                    height: 250,
                                }}
                                controls
                                resizeMode="contain"
                            />
                        )}

                        {/* PDF */}
                        {selectedFile?.type == 'pdf' && (
                            <View style={{ width: '95%', height: '90%' }}>
                                <Pdf
                                    source={{ uri: selectedFile.uri }}
                                    style={{
                                        flex: 1,
                                        borderRadius: 10,
                                    }}
                                    trustAllCerts={false}
                                    onLoadComplete={(numberOfPages) => {
                                        console.log(`Total Pages: ${numberOfPages}`);
                                    }}
                                    onError={(error) => {
                                        console.log(error);
                                    }}
                                />
                            </View>
                        )}


                        {selectedFile?.type === 'doc' && (
                            <View style={{ width: '95%', height: '90%' }}>
                                <WebView
                                    source={{
                                        uri: `${selectedFile.uri}`,
                                    }}
                                    style={{ flex: 1, borderRadius: 10 }}
                                />
                            </View>
                        )}




                    </View>
                </Modal>

            </ScrollView>
        </SafeAreaView>
    );
}