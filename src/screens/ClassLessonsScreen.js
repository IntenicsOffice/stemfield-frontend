import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Alert,
    Dimensions,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import Config from 'react-native-config';
import { getLessionsBySubject } from '../../controller/CommonController';

const { width } = Dimensions.get('window');

export default function ClassLessonsScreen() {
    const route = useRoute();
    const navigation = useNavigation();

    const { classId, subjectId, subjectName, className } = route.params || {};

    // console.log('ClassLessonsScreen--------------', classId)
    // console.log('ClassLessonsScreen --------------', subjectId)

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const emojis = ['📘', '📗', '📙', '📕', '📚', '📝'];

    const getRandomEmoji = () => {
        return emojis[Math.floor(Math.random() * emojis.length)];
    };


    const fetchLessons = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getLessionsBySubject(classId, subjectId);
            setLessons(response?.data);
        } catch (err) {
            console.error('Fetch lessons error:', err);
            setError('Failed to load lessons. Please try again.');
            setLessons([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (classId) {
            fetchLessons()
        }
    }, [classId]);

    const getFileInfo = (lesson) => {
        const text = `${lesson?.name} ${lesson?.description}`.toLowerCase();

        if (text.includes('math') || text.includes('addition') || text.includes('subtraction')) {
            return { emoji: '🧮', color: '#3b82f6' };
        }
        if (text.includes('science') || text.includes('physics')) {
            return { emoji: '🔬', color: '#10b981' };
        }
        if (text.includes('history')) {
            return { emoji: '📜', color: '#f59e0b' };
        }
        if (text.includes('computer')) {
            return { emoji: '💻', color: '#6366f1' };
        }

        return { emoji: '📘', color: '#64748b' };
    };

    const openLesson = (lesson) => {
        navigation.navigate('LessonDetailScreen', {
            lesson: lesson._id,
            classId,
            subjectId


        });
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: '#ffffff',
                borderBottomWidth: 1,
                borderBottomColor: '#e2e8f0',
                shadowColor: '#000',
                shadowOpacity: 0.05,
                shadowRadius: 8,
                elevation: 4,
            }}>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={{
                        padding: 6
                    }}
                >
                    <Text style={{
                        fontSize: 18,
                        color: '#0ea5e9',
                        fontWeight: '600'
                    }}>
                        ⬅️
                    </Text>
                </TouchableOpacity>


                <View style={{
                    flex: 1,
                    alignItems: 'center',
                    paddingHorizontal: 10
                }}>
                    <Text
                        numberOfLines={1}
                        style={{
                            fontSize: 16,
                            fontWeight: '700',
                            color: '#0f172a'
                        }}
                    >
                        {className || 'Class'}
                    </Text>

                    <Text
                        numberOfLines={1}
                        style={{
                            fontSize: 13,
                            color: '#64748b',
                            marginTop: 2
                        }}
                    >
                        {subjectName || 'Subject'}
                    </Text>
                </View>


                <TouchableOpacity
                    onPress={fetchLessons}
                    style={{
                        backgroundColor: '#f1f5f9',
                        padding: 8,
                        borderRadius: 10
                    }}
                >
                    <Text style={{
                        fontSize: 16
                    }}>
                        🔄
                    </Text>
                </TouchableOpacity>

            </View> */}

            <StatusBar
                backgroundColor="#4F46E5"
                barStyle="light-content"
            />
            <View style={styles.topHeader}>

                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >

                    <Text style={styles.backText}>
                        ←
                    </Text>

                </TouchableOpacity>

                <View style={{
                    flex: 1,
                    alignItems: 'center',
                    paddingHorizontal: 10
                }}>
                    <Text
                        numberOfLines={1}
                        style={styles.topHeaderText}
                    >
                       📝 {className || 'Class'}
                    </Text>

                    <Text
                        numberOfLines={1}
                        style={styles.headerSubtitle}>
                        {subjectName || 'Subject'}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={fetchLessons}
                    style={styles.backBtn}>
                    <Text style={{
                        color: '#fff',
                        fontSize: 20,
                        fontWeight: '700',
                    }}>
                        ↻
                    </Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color="#10b981" />
                    <Text style={styles.loadingText}>Loading lessons...</Text>
                </View>
            ) : error ? (
                <View style={styles.centerContainer}>
                    <Text style={styles.errorIcon}>⚠️</Text>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity style={styles.retryButton} onPress={fetchLessons}>
                        <Text style={styles.retryText}>Try Again</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.lessonHeader}>
                        <Text style={styles.lessonCountText}>
                            {lessons?.length} Lesson{lessons?.length !== 1 ? 's' : ''}
                        </Text>
                    </View>

                    {lessons?.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyIcon}>📚</Text>
                            <Text style={styles.emptyText}>
                                No lessons available for Class {className}
                            </Text>
                        </View>
                    ) : (
                        lessons?.map((lesson) => {
                            const fileInfo = getFileInfo(lesson);
                            return (
                                <TouchableOpacity
                                    key={lesson._id}
                                    style={styles.lessonCard}
                                    onPress={() => openLesson(lesson)}
                                    activeOpacity={0.92}
                                >
                                    <View style={styles.cardContent}>
                                        <View style={[
                                            styles.fileIconContainer,
                                            { backgroundColor: fileInfo.color + '15' }
                                        ]}>
                                            <Text style={styles.fileEmoji}>{getRandomEmoji()}</Text>
                                        </View>

                                        <View style={styles.lessonInfo}>
                                            <Text style={styles.lessonTitle} numberOfLines={2}>
                                                {`${lesson?.name} : ${lesson.description}`}
                                            </Text>

                                            {lesson?.description && (
                                                <Text style={styles.lessonDescription} numberOfLines={2}>
                                                    Basic concepts of variables, constants, and expressions with examples.
                                                </Text>
                                            )}

                                            <View style={styles.footerRow}>
                                                <View style={[
                                                    styles.fileTypeTag,
                                                    { backgroundColor: fileInfo.color + '10' }
                                                ]}>

                                                </View>

                                                <Text style={styles.dateText}>
                                                    {new Date('2026-04-01T10:00:00Z').toLocaleDateString('en-IN', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            );
                        })
                    )}
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },

    /* Header */
    header: {
        backgroundColor: '#ffffff',
        paddingVertical: 16,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        elevation: 3,
    },
    backButton: {
        paddingVertical: 8,
        paddingRight: 12,
    },
    // backText: {
    //     fontSize: 18,
    //     color: '#0ea5e9',
    //     fontWeight: '600',
    // },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1e2937',
    },
    // headerSubtitle: {
    //     fontSize: 13,
    //     color: '#64748b',
    //     marginTop: 2,
    // },
    refreshButton: {
        padding: 8,
    },
    refreshIcon: {
        fontSize: 24,
        color: '#10b981',
    },

    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },

    lessonHeader: {
        marginBottom: 20,
    },
    lessonCountText: {
        fontSize: 17,
        fontWeight: '700',
        color: '#334155',
    },

    lessonCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    fileIconContainer: {
        width: 62,
        height: 62,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    fileEmoji: {
        fontSize: 32,
    },
    lessonInfo: {
        flex: 1,
    },
    lessonTitle: {
        fontSize: 17.5,
        fontWeight: '700',
        color: '#1e2937',
        lineHeight: 24,
        marginBottom: 8,
    },
    lessonDescription: {
        fontSize: 15,
        color: '#475569',
        lineHeight: 21,
        marginBottom: 12,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    fileTypeTag: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
    },
    fileTypeText: {
        fontSize: 13,
        fontWeight: '700',
    },
    dateText: {
        fontSize: 13.5,
        color: '#94a3b8',
        fontWeight: '500',
    },

    /* Center States */
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16.5,
        color: '#64748b',
    },
    errorIcon: {
        fontSize: 60,
        marginBottom: 16,
        opacity: 0.8,
    },
    errorText: {
        fontSize: 16.5,
        color: '#ef4444',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 24,
    },
    retryButton: {
        backgroundColor: '#10b981',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 30,
    },
    retryText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },

    /* Empty State */
    emptyContainer: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyIcon: {
        fontSize: 85,
        marginBottom: 20,
        opacity: 0.75,
    },
    emptyText: {
        fontSize: 17.5,
        color: '#94a3b8',
        textAlign: 'center',
        lineHeight: 26,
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