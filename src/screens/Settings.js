import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Alert,
    LayoutAnimation,
    Platform,
    UIManager
} from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getModuleType } from '../../controller/CommonController';
import { useFocusEffect } from '@react-navigation/native';


// if (
//     Platform.OS === 'android' &&
//     UIManager.setLayoutAnimationEnabledExperimental
// ) {
//     UIManager.setLayoutAnimationEnabledExperimental(true);
// }

const SettingsScreen = () => {
    const navigation = useNavigation();
    const [expandedSection, setExpandedSection] = useState(null);
    // const [settingsSections, setSettingsSections] = useState([]);

    const settingsSections = [
        {
            id: 1,
            title: "User Management",
            subtitle: "Manage users, profiles and permissions",
            emoji: "👥",
            color: "#4A6CF7",
            children: [{
                id: 11,
                title: "Profile & Account",
                subtitle: "Manage your profile and account",
                emoji: "👤",
                color: "#4A6CF7",
                screen: "UserRegisterScreen"
            },
            {
                id: 12,
                title: "Role Assign",
                subtitle: "Assign roles and manage permissions",
                emoji: "🛡️",
                color: "#10B981",
                screen: "RoleAssignScreen"
            }
            ]
        },

        {
            id: 2,
            title: "Academic Management",
            subtitle: "Manage classes, lessons and subjects",
            emoji: "🎓",
            color: "#AF52DE",

            children: [

                {
                    id: 22,
                    title: "Create Class",
                    subtitle: "Add and organize classes",
                    emoji: "🏫",
                    color: "#4A6CF7",
                    screen: "ClassManager"
                },

                {
                    id: 23,
                    title: "Create Subjects",
                    subtitle: "Create and manage subjects",
                    emoji: "📚",
                    color: "#34C759",
                    screen: "SubjectManager"
                },
                {
                    id: 25,
                    title: "Manage Class Subjects",
                    subtitle: "Assign subjects to classes",
                    emoji: "🧑‍🏫",
                    color: "#FF2D55",
                    screen: "ClassSubjectSelector"
                },
                {
                    id: 24,
                    title: "Create Lesson",
                    subtitle: "Add lessons and course content",
                    emoji: "📖",
                    color: "#5856D6",
                    screen: "LessonManager"
                },
                {
                    id: 21,
                    title: "Upload Lessons",
                    subtitle: "Upload and manage lessons",
                    emoji: "📤",
                    color: "#10B981",
                    screen: "UploadLessonScreen"
                },

                {
                    id: 27,
                    title: "Upload Curriculum",
                    subtitle: "Upload and manage curriculum materials",
                    emoji: "📤",
                    color: "#10B981",
                    screen: "UploadCurriculumScreen"
                },
            ]
        },

        {
            id: 3,
            title: "Student Management",
            subtitle: "Manage student registration and records",
            emoji: "📝",
            color: "#FF9500",
            children: [
                {
                    id: 31,
                    title: "Student Registration",
                    subtitle: "Add student details easily",
                    emoji: "🎓",
                    color: "#4A6CF7",
                    screen: "StudentRegistrationScreen"
                },
                // {
                //     id: 32,
                //     title: "Guardian Details",
                //     subtitle: "Manage parent & guardian information",
                //     emoji: "👨‍👩‍👦",
                //     color: "#10B981",
                //     screen: "GuardianDetailsScreen"
                // }
            ]
        },

        {
            id: 4,
            title: "Access Control",
            subtitle: "Manage module access permissions",
            emoji: "🔐",
            color: "#FF2D55",
            children: [
                {
                    id: 41,
                    title: "Role Based Module",
                    subtitle: "Control access by roles",
                    emoji: "⚙️",
                    color: "#FF2D55",
                    screen: "RoleBasedUI"
                }
            ]
        },

        {
            id: 5,
            title: "About Stemfield LMS",
            subtitle: "Version details and policies",
            emoji: "ℹ️",
            color: "#5856D6",
            screen: null
        }
    ];

    const toggleSection = (id) => {

        LayoutAnimation.configureNext(
            LayoutAnimation.Presets.easeInEaseOut
        );

        setExpandedSection(
            expandedSection === id ? null : id
        );
    };


    const handleNavigation = (item) => {

        if (item?.screen) {

            navigation.navigate(item.screen);

        } else {

            Alert.alert(
                item.title,
                `You clicked on "${item.title}"`,
                [{ text: 'OK' }]
            );
        }
    };

    return (

        <SafeAreaProvider style={styles.safeArea}>

            <StatusBar
                barStyle="dark-content"
                backgroundColor="#F8F9FA"
            />

            {/* HEADER */}

            <View style={styles.header}>

                <Text style={styles.headerTitle}>
                    ⚙️ Settings
                </Text>

                <Text style={styles.headerSubtitle}>
                    Manage your LMS modules and preferences
                </Text>

            </View>

            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
            >

                {/* USER CARD */}

                <View style={styles.userCard}>

                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            SS
                        </Text>
                    </View>

                    <View style={styles.userInfo}>

                        <Text style={styles.userName}>
                            Ssd Patel
                        </Text>

                        <Text style={styles.userEmail}>
                            ssd@example.com
                        </Text>

                    </View>

                    <TouchableOpacity style={styles.editButton}>

                        <Text style={styles.editText}>
                            Edit
                        </Text>

                    </TouchableOpacity>

                </View>

                {/* SETTINGS */}

                <View style={styles.settingsContainer}>

                    {
                        settingsSections.map((section) => {

                            const hasChildren =
                                section?.children?.length > 0;

                            const isExpanded =
                                expandedSection === section.id;

                            return (

                                <View
                                    key={section.id}
                                    style={styles.sectionWrapper}
                                >

                                    <TouchableOpacity
                                        activeOpacity={0.85}
                                        style={styles.parentCard}
                                        onPress={() => {

                                            if (hasChildren) {
                                                toggleSection(section.id);
                                            } else {
                                                handleNavigation(section);
                                            }

                                        }}
                                    >

                                        <View
                                            style={[
                                                styles.iconContainer,
                                                {
                                                    backgroundColor:
                                                        section.color + '20'
                                                }
                                            ]}
                                        >

                                            <Text style={styles.icon}>
                                                {section.emoji}
                                            </Text>

                                        </View>

                                        <View style={styles.settingContent}>

                                            <Text style={styles.settingTitle}>
                                                {section.title}
                                            </Text>

                                            <Text style={styles.settingSubtitle}>
                                                {section.subtitle}
                                            </Text>

                                        </View>

                                        <Text style={styles.chevron}>
                                            {
                                                hasChildren
                                                    ?
                                                    isExpanded
                                                        ? '⌃'
                                                        : '⌄'
                                                    :
                                                    '›'
                                            }
                                        </Text>

                                    </TouchableOpacity>

                                    {/* CHILD MODULES */}

                                    {
                                        isExpanded &&
                                        hasChildren &&
                                        (
                                            <View style={styles.childContainer}>

                                                {
                                                    section.children.map((child) => (

                                                        <TouchableOpacity
                                                            key={child.id}
                                                            activeOpacity={0.8}
                                                            style={styles.childCard}
                                                            onPress={() => handleNavigation(child)}
                                                        >

                                                            <View
                                                                style={[
                                                                    styles.childIconContainer,
                                                                    {
                                                                        backgroundColor:
                                                                            child.color + '20'
                                                                    }
                                                                ]}
                                                            >

                                                                <Text style={styles.childIcon}>
                                                                    {child.emoji}
                                                                </Text>

                                                            </View>

                                                            <View style={{ flex: 1 }}>

                                                                <Text style={styles.childTitle}>
                                                                    {child.title}
                                                                </Text>

                                                                <Text style={styles.childSubtitle}>
                                                                    {child.subtitle}
                                                                </Text>

                                                            </View>

                                                            <Text style={styles.childArrow}>
                                                                ›
                                                            </Text>

                                                        </TouchableOpacity>

                                                    ))
                                                }

                                            </View>
                                        )
                                    }

                                </View>

                            );
                        })
                    }

                </View>

                {/* LOGOUT */}

                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={() =>

                        Alert.alert(
                            "Logout",
                            "Are you sure you want to logout?",
                            [

                                {
                                    text: "Cancel",
                                    style: "cancel"
                                },

                                {
                                    text: "Logout",
                                    style: "destructive",

                                    onPress: async () => {

                                        try {

                                            await AsyncStorage.clear();

                                            navigation.replace('Login');

                                        } catch (error) {

                                            Alert.alert(
                                                'Error',
                                                'Something went wrong'
                                            );
                                        }
                                    }
                                }
                            ]
                        )
                    }
                >

                    <Text style={styles.logoutText}>
                        🚪 Logout
                    </Text>

                </TouchableOpacity>

            </ScrollView>

        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: '#F5F7FB'
    },

    container: {
        flex: 1
    },

    header: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#ECECEC'
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1C1C1E'
    },

    headerSubtitle: {
        marginTop: 4,
        fontSize: 13,
        color: '#666'
    },

    userCard: {
        backgroundColor: '#FFFFFF',
        margin: 20,
        padding: 18,
        borderRadius: 22,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 3
        }
    },

    avatar: {
        width: 65,
        height: 65,
        borderRadius: 32.5,
        backgroundColor: '#4A6CF7',
        justifyContent: 'center',
        alignItems: 'center'
    },

    avatarText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '800'
    },

    userInfo: {
        flex: 1,
        marginLeft: 15
    },

    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1C1C1E'
    },

    userEmail: {
        fontSize: 13,
        color: '#777',
        marginTop: 3
    },

    editButton: {
        backgroundColor: '#EEF2FF',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12
    },

    editText: {
        color: '#4A6CF7',
        fontWeight: '700'
    },

    settingsContainer: {
        paddingHorizontal: 20
    },

    sectionWrapper: {
        marginBottom: 16
    },

    parentCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 2
        }
    },

    iconContainer: {
        width: 54,
        height: 54,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15
    },

    icon: {
        fontSize: 26
    },

    settingContent: {
        flex: 1
    },

    settingTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E'
    },

    settingSubtitle: {
        fontSize: 13,
        color: '#777',
        marginTop: 4
    },

    chevron: {
        fontSize: 22,
        color: '#999'
    },

    childContainer: {
        marginTop: 10,
        paddingLeft: 16
    },

    childCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#F0F0F0'
    },

    childIconContainer: {
        width: 45,
        height: 45,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14
    },

    childIcon: {
        fontSize: 22
    },

    childTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1C1C1E'
    },

    childSubtitle: {
        fontSize: 12,
        color: '#777',
        marginTop: 2
    },

    childArrow: {
        fontSize: 22,
        color: '#AAA'
    },

    logoutButton: {
        backgroundColor: '#FF3B30',
        marginHorizontal: 20,
        marginVertical: 24,
        paddingVertical: 17,
        borderRadius: 18,
        alignItems: 'center'
    },

    logoutText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '700'
    }

});

export default SettingsScreen;