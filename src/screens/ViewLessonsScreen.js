import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Alert,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { getClass } from '../../controller/CommonController';

export default function ViewLessonsScreen() {
    const navigation = useNavigation();
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch Classes
    const fetchClasses = async () => {
        setLoading(true);
        try {
            const response = await getClass();
            if (response?.success && response?.data) {
                setClasses(response.data);
            } else {
                throw new Error(response?.message || 'Failed to fetch classes');
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load classes');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchClasses();
        }, [])
    );

    const handleClassPress = (cls) => {
        navigation.navigate('ClassSubjects', {
            classId: cls._id,
            className: cls.name,
        });
    };

    const renderClassCards = () => {
        if (classes.length === 0) {
            return <Text style={styles.emptyText}>No classes available</Text>;
        }

        return (
            <View style={styles.classGrid}>
                {classes.map((cls) => {
                    return (
                        <TouchableOpacity
                            key={cls._id}
                            style={styles.classCard}
                            onPress={() => handleClassPress(cls)}
                            activeOpacity={0.88}
                        >
                            <View
                                style={{
                                    width: 120,
                                    height: 90,
                                    borderRadius: 20,
                                    backgroundColor: '#f0fdf4',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: 16,
                                    overflow: 'hidden'
                                }}
                            >
                                <Image
                                    source={require('../../assets/images/stemfield_class.jpg')}
                                    // source={require('../../assets/images/smart_class.jpg')}
                                    resizeMode="cover"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                    }}
                                />
                            </View>
                            <Text style={styles.classNumber}>{cls.name}</Text>
                            <Text style={{...styles.lessonCount,left:5}}>View Lessons →</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>


            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#10b981" />
                    <Text style={styles.loadingText}>Loading classes...</Text>
                </View>
            ) : (
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 14,
                        paddingVertical: 12,
                        alignItems: 'center',
                        shadowColor: '#000',
                        shadowOpacity: 0.06,
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 4 },
                        elevation: 4,
                        borderWidth: 1,
                        borderColor: '#f1f5f9',
                        marginBottom: 20
                    }}>
                        <Text style={{
                            fontSize: 17,
                            fontWeight: '700',
                            color: '#0f172a',
                            letterSpacing: 0.5
                        }}>
                            🎓 Select Class
                        </Text>
                    </View>
                    {renderClassCards()}
                </ScrollView>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    refreshIcon: {
        fontSize: 26,
        color: '#10b981',
    },

    scrollContent: {
        padding: 10,
        paddingBottom: 100,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#334155',
        marginBottom: 20,
        paddingLeft: 4,
    },

    /* Class Grid */
    classGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    classCard: {
        width: '47%',
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 12,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },
    classIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 42,
        backgroundColor: '#f0fdf4',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    classEmoji: {
        fontSize: 48,
    },
    classNumber: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1e2937',
        marginBottom: 6,
    },
    lessonCount: {
        fontSize: 14,
        color: '#10b981',
        fontWeight: '600',
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 100,
    },
    loadingText: { marginTop: 16, fontSize: 16.5, color: '#64748b' },
    emptyText: {
        fontSize: 17.5,
        color: '#94a3b8',
        textAlign: 'center',
        marginTop: 50,
    },
    logo: {
        borderRadius: 50,
        width: 250,
        height: 80,
        left: 5,
    },

});