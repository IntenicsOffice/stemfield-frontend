// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Modal, Alert, ScrollView, StyleSheet } from 'react-native';
// import { getModuleType, getRoleType } from '../../controller/CommonController';
// import { useFocusEffect } from '@react-navigation/native';

// const RoleBasedUI = ({ navigation }) => {
//     const ALL_TABS = ['Home', 'Devices', 'Settings'];

//     const ALL_MODULES = [
//         { id: 1, title: 'User Register' },
//         { id: 2, title: 'Role Assign' },
//         { id: 3, title: 'Upload Lesson' },
//         { id: 4, title: 'Class Manager' },
//         { id: 5, title: 'Subject Manager' },
//         { id: 6, title: 'Lesson Manager' },
//         { id: 7, title: 'Class Subject Selector' },
//     ];

//     const ROLES = ['super_admin', 'administrator', 'admin', 'user', 'team'];

//     const [modalVisible, setModalVisible] = useState(false);
//     const [selectedRole, setSelectedRole] = useState(null);
//     const [selectedTabs, setSelectedTabs] = useState([]);
//     const [selectedModules, setSelectedModules] = useState([]);
//     const [availableDesignations, setAvailableDesignations] = useState([]);
//     const [settingsOption, setSettingsOption] = useState([]);


//     // ====================== FETCH FUNCTIONS ======================
//     useFocusEffect(
//         React.useCallback(() => {
//             fetchRoles();
//             fetchModules()
//         }, []),
//     );

//     // Fetch Classes
//     const fetchModules = async () => {
//         try {
//             const response = await getModuleType();
//             console.log('getModuleType---->>>>>>>', response)
//             if (response?.success && response?.data) {
//                 const formattedData = response.data.map((item, index) => ({

//                     id: item?._id || index + 1,
//                     title: item?.title || '',
//                     subtitle: item?.subtitle || '',
//                     emoji: item?.emoji || '📁',
//                     color: item?.color || '#4A6CF7',
//                     screen: item?.mobileRoute || null,
//                     children: item?.children
//                         ?
//                         item.children.map((child, childIndex) => ({
//                             id: child?._id || childIndex + 1,
//                             title: child?.title || '',
//                             subtitle: child?.subtitle || '',
//                             emoji: child?.emoji || '📄',
//                             color: child?.color || '#4A6CF7',
//                             screen: child?.mobileRoute || null,
//                             mobileComponent:
//                                 child?.mobileComponent || '',
//                             mobileRoute:
//                                 child?.mobileRoute || '',
//                             key:
//                                 child?.key || ''

//                         }))
//                         :
//                         []

//                 }));

//                 console.log(
//                     'formattedData------>>>>>>',
//                     formattedData
//                 );

//                 setSettingsOption(formattedData);

//             } else {
//                 throw new Error(response?.message || 'Failed to fetch classes');
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Failed to load classes');
//             console.error(err);
//         }
//     };

//     const toggleItem = (item, list, setList) => {
//         list.includes(item)
//             ? setList(list.filter(i => i !== item))
//             : setList([...list, item]);
//     };

//     const toggleModule = (id) => {
//         selectedModules.includes(id)
//             ? setSelectedModules(selectedModules.filter(i => i !== id))
//             : setSelectedModules([...selectedModules, id]);
//     };

//     const handleSubmit = () => {
//         const data = {
//             role: selectedRole,
//             tabs: selectedTabs,
//             modules: selectedModules,
//         };

//         Alert.alert('Saved', JSON.stringify(data, null, 2));
//         setModalVisible(false);
//     };


//     const fetchRoles = async () => {
//         try {
//             const response = await getRoleType();
//             console.log('fetchRoles', response.data)
//             if (response?.status === 200) {
//                 setAvailableDesignations(response.data);
//             } else {
//                 Alert.alert('Error', response?.message || 'Failed to load roles');
//             }
//         } catch (error) {
//             console.log('Error fetching roles:', error);
//             Alert.alert('Error', 'Something went wrong while loading roles');
//         }
//     };

//     return (
//         <View style={styles.container}>

//             {/* 🔥 TOP HEADER */}
//             <View style={styles.topHeader}>
//                 <TouchableOpacity
//                     onPress={() => navigation?.goBack?.()}
//                     style={styles.backBtn}
//                 >
//                     <Text style={{ fontSize: 18 }}>⬅️</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.topHeaderText}>Role Management</Text>

//                 <View style={{ width: 30 }} />
//             </View>

//             {/* 🔥 Configure Role Button (NOW BELOW HEADER) */}
//             <TouchableOpacity
//                 style={styles.configBtn}
//                 onPress={() => setModalVisible(true)}
//             >
//                 <Text style={styles.configText}>🔐 Configure Role</Text>
//             </TouchableOpacity>

//             {/* MODAL */}
//             <Modal visible={modalVisible} animationType="slide">
//                 <View style={styles.modalContainer}>

//                     {/* HEADER */}
//                     <View style={styles.header}>
//                         <Text style={styles.headerText}>Role Configuration</Text>

//                         <TouchableOpacity
//                             onPress={() => setModalVisible(false)}
//                             style={styles.closeIcon}
//                         >
//                             <Text style={{ fontSize: 18 }}>❌</Text>
//                         </TouchableOpacity>
//                     </View>

//                     <ScrollView showsVerticalScrollIndicator={false}>

//                         {/* ROLE */}
//                         <Text style={styles.sectionTitle}>Select Role</Text>
//                         <View style={styles.grid}>
//                             {availableDesignations.map(role => (
//                                 <TouchableOpacity
//                                     key={role._id}
//                                     style={[
//                                         styles.card,
//                                         selectedRole === role._id && styles.selectedCard
//                                     ]}
//                                     onPress={() => setSelectedRole(role._id)}
//                                 >
//                                     <Text style={styles.cardText}>{role.name}</Text>
//                                 </TouchableOpacity>
//                             ))}
//                         </View>

//                         {/* TABS */}
//                         <Text style={styles.sectionTitle}>Bottom Tabs</Text>
//                         {ALL_TABS.map(tab => (
//                             <TouchableOpacity
//                                 key={tab}
//                                 style={styles.listItem}
//                                 onPress={() => toggleItem(tab, selectedTabs, setSelectedTabs)}
//                             >
//                                 <Text style={styles.listText}>
//                                     {selectedTabs.includes(tab) ? '✅' : '⬜'} {tab}
//                                 </Text>
//                             </TouchableOpacity>
//                         ))}

//                         {/* MODULES */}
//                         <Text style={styles.sectionTitle}>Select Modules</Text>
//                         {settingsOption.map(mod => (
//                             <TouchableOpacity
//                                 key={mod.id}
//                                 style={styles.listItem}
//                                 onPress={() => toggleModule(mod.id)}
//                             >
//                                 <Text style={styles.listText}>
//                                     {selectedModules.includes(mod.id) ? '✅' : '⬜'} {mod.title}
//                                 </Text>
//                             </TouchableOpacity>
//                         ))}

//                     </ScrollView>

//                     {/* FOOTER */}
//                     <View style={styles.footer}>
//                         <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
//                             <Text style={styles.btnText}>Save</Text>
//                         </TouchableOpacity>
//                     </View>

//                 </View>
//             </Modal>
//         </View>
//     );
// };

// export default RoleBasedUI;

// const styles = StyleSheet.create({

//     container: {
//         flex: 1,
//         backgroundColor: '#f2f4f8',
//     },

//     /* 🔥 TOP HEADER */
//     topHeader: {
//         backgroundColor: '#fff',
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         paddingHorizontal: 15,
//         paddingVertical: 12,
//         elevation: 3,
//     },

//     backBtn: {
//         padding: 5,
//     },

//     topHeaderText: {
//         fontSize: 18,
//         fontWeight: 'bold',
//     },

//     /* 🔥 CONFIG BUTTON */
//     configBtn: {
//         backgroundColor: '#4A90E2',
//         margin: 15,
//         padding: 12,
//         borderRadius: 10,
//         alignItems: 'center',
//     },

//     configText: {
//         color: '#fff',
//         fontWeight: 'bold',
//     },

//     /* MODAL */
//     modalContainer: {
//         flex: 1,
//         backgroundColor: '#F5F7FB',
//         padding: 15,
//     },

//     header: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         paddingVertical: 10,
//     },

//     closeIcon: {
//         padding: 5,
//     },

//     headerText: {
//         fontSize: 20,
//         fontWeight: 'bold',
//     },

//     sectionTitle: {
//         marginTop: 15,
//         marginBottom: 8,
//         fontWeight: 'bold',
//         fontSize: 16,
//     },

//     grid: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//     },

//     card: {
//         padding: 10,
//         backgroundColor: '#fff',
//         borderRadius: 10,
//         margin: 5,
//         elevation: 2,
//     },

//     selectedCard: {
//         backgroundColor: '#4A90E2',
//     },

//     cardText: {
//         color: '#333',
//     },

//     listItem: {
//         backgroundColor: '#fff',
//         padding: 12,
//         borderRadius: 10,
//         marginVertical: 5,
//         elevation: 1,
//     },

//     listText: {
//         fontSize: 14,
//     },

//     footer: {
//         marginTop: 10,
//     },

//     submitBtn: {
//         backgroundColor: 'green',
//         padding: 12,
//         borderRadius: 10,
//     },

//     btnText: {
//         color: '#fff',
//         textAlign: 'center',
//         fontWeight: 'bold',
//     },
// });

import React, { useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Alert,
    ScrollView,
    StyleSheet,
    StatusBar,
    ActivityIndicator
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

import {
    getAssignedModule,
    getModuleType,
    getRoleType,
    postRoleAssign
} from '../../controller/CommonController';

const RoleBasedUI = ({ navigation }) => {

    const ALL_TABS = [
        '🏠︎ Home',
        '📡 Devices',
        '⚙️ Settings'
    ];

    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedTabs, setSelectedTabs] = useState([]);
    const [selectedModules, setSelectedModules] = useState([]);
    const [availableDesignations, setAvailableDesignations] = useState([]);
    const [settingsOption, setSettingsOption] = useState([]);

    // ================= FETCH =================

    useFocusEffect(
        React.useCallback(() => {
            fetchRoles();
            fetchModules();
        }, [])
    );

    const renderDesignations = () => {

        if (
            !availableDesignations ||
            availableDesignations.length === 0
        ) {

            return (
                <Text
                    style={{
                        textAlign: 'center',
                        marginTop: 20,
                        fontSize: 16,
                        color: '#888',
                    }}
                >
                    😔 Data not available
                </Text>
            );
        }

        return availableDesignations.map(
            (item, index) => (

                <TouchableOpacity
                    key={item?._id || index}
                    activeOpacity={0.8}
                    onPress={() => {
                        console.log('item------->>>>>>>>>', item)
                        fetchModulebyId(item?._id)
                    }}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        padding: 14,
                        marginBottom: 12,
                        backgroundColor: '#fff',
                        borderRadius: 14,
                        borderWidth: 1,
                        borderColor: '#EEF2FF',
                        elevation: 2,
                    }}
                >

                    {/* Left Emoji Circle */}
                    <View
                        style={{
                            width: 45,
                            height: 45,
                            borderRadius: 25,
                            backgroundColor: '#EEF2FF',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginRight: 12,
                        }}
                    >
                        <Text style={{ fontSize: 22 }}>
                            👨‍💼
                        </Text>
                    </View>

                    {/* Name */}
                    <View style={{ flex: 1 }}>

                        <Text
                            style={{
                                fontSize: 16,
                                fontWeight: '700',
                                color: '#222',
                            }}
                        >
                            {index + 1}. {item?.name}
                        </Text>

                        <Text
                            style={{
                                fontSize: 12,
                                color: '#777',
                                marginTop: 2,
                            }}
                        >
                            Tap to view details
                        </Text>

                    </View>

                    {/* Right Arrow */}
                    <Text
                        style={{
                            fontSize: 18,
                            color: '#999',
                        }}
                    >
                        ➜
                    </Text>

                </TouchableOpacity>
            )
        );
    };


    const handleSubmit = async () => {
        setLoading(true);
        try {
            const payload = {
                modules: selectedModules
            };
            const response = await postRoleAssign(payload, selectedRole);
            console.log('postRoleAssign------>>>>>>>>>>>>', response)
            if (response?.status === 201 || response?.success) {
                setModalVisible(false);
                Alert.alert('✅ Success', 'Role Assigned successfully');
                setSelectedModules([])
                setSelectedRole(null)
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

    // ================= FETCH MODULES =================

    const fetchModules = async (id) => {
        setLoading(true);
        try {
            const response = id
                ? await getModuleType(id)
                : await getModuleType();

            if (response?.success && response?.data) {

                const formattedData =
                    response.data.map((item, index) => ({

                        id:
                            item?._id || index + 1,

                        title:
                            item?.title || '',

                        subtitle:
                            item?.subtitle || '',

                        emoji:
                            item?.emoji || '📁',

                        color:
                            item?.color || '#4A6CF7',

                        screen:
                            item?.mobileRoute || null,

                        type:
                            item?.type || '',

                        children:
                            item?.children
                                ?
                                item.children.map(
                                    (child, childIndex) => ({

                                        id:
                                            child?._id ||
                                            childIndex + 1,

                                        title:
                                            child?.title || '',

                                        subtitle:
                                            child?.subtitle || '',

                                        emoji:
                                            child?.emoji || '📄',

                                        color:
                                            child?.color ||
                                            '#4A6CF7',

                                        screen:
                                            child?.mobileRoute ||
                                            null,

                                        mobileComponent:
                                            child?.mobileComponent ||
                                            '',

                                        mobileRoute:
                                            child?.mobileRoute ||
                                            '',

                                        key:
                                            child?.key || '',

                                        type:
                                            child?.type || '',
                                        isAssigned
                                            :
                                            child?.isAssigned || '',
                                    })
                                )
                                :
                                []

                    }));
                setSettingsOption(formattedData);

                // Assigned module ids collect karna
                const assignedModuleIds = [];

                response.data.forEach((item) => {

                    // Children check
                    if (item?.children?.length) {

                        item.children.forEach((child) => {

                            if (child?.isAssigned) {
                                assignedModuleIds.push(child._id);
                            }
                        });
                    }
                });

                setSelectedModules(assignedModuleIds);


            } else {

                throw new Error(
                    response?.message ||
                    'Failed to fetch modules'
                );
            }

        } catch (err) {

            console.log(err);

            Alert.alert(
                'Error',
                'Failed to load modules'
            );

        } finally {

            setLoading(false);
        }
    };

    // ================= FETCH ROLES =================

    const fetchRoles = async () => {

        try {

            const response = await getRoleType();
            console.log('fetchRoles------------', response)
            if (response?.status === 200) {
                setAvailableDesignations(
                    response.data
                );
            } else {

                Alert.alert(
                    'Error',
                    response?.message ||
                    'Failed to load roles'
                );
            }

        } catch (error) {

            console.log(
                'Error fetching roles:',
                error
            );

            Alert.alert(
                'Error',
                'Something went wrong while loading roles'
            );
        }
    };




    const fetchModulebyId = async (id) => {
        try {
            const response = await getAssignedModule(id);
            if (response?.status === 200) {

                let moduleNames = [];

                response?.data?.forEach((header) => {

                    if (
                        header?.children &&
                        header.children.length > 0
                    ) {
                        header.children.forEach((child) => {
                            moduleNames.push(
                                `${child?.emoji || '📌'} ${child?.title}`
                            );
                        });
                    }
                });

                // Alert message banana
                const message =
                    moduleNames.length > 0
                        ? moduleNames.join('\n')
                        : 'No modules assigned';

                Alert.alert(
                    '📚 Assigned Modules',
                    message
                );

            } else {

                Alert.alert(
                    'Error',
                    response?.message ||
                    'Failed to load roles'
                );
            }

        } catch (error) {

            Alert.alert(
                'Error',
                error?.message || 'Something went wrong'
            );
        }
    };

    const toggleItem = (
        item,
        list,
        setList
    ) => {

        list.includes(item)
            ?
            setList(
                list.filter(i => i !== item)
            )
            :
            setList([...list, item]);
    };

    // ================= TOGGLE MODULE =================

    const toggleModule = (id) => {

        selectedModules.includes(id)
            ?
            setSelectedModules(
                selectedModules.filter(i => i !== id)
            )
            :
            setSelectedModules([
                ...selectedModules,
                id
            ]);
    };



    return (

        <View style={styles.container}>
            <StatusBar
                backgroundColor="#4F46E5"
                barStyle="light-content"
            />

            {/* HEADER */}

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
                        🔐 Role Management
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Manage role permissions & modules
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

            {/* CONFIG BUTTON */}

            <TouchableOpacity
                style={styles.configBtn}
                activeOpacity={0.85}
                onPress={() => setModalVisible(true)}
            >

                <Text style={styles.configText}>
                    ⚙️ Configure Role Access
                </Text>

            </TouchableOpacity>

            {/* MODAL */}
            {/* <View style={{paddingHorizontal:12}}>
                {renderDesignations()}
            </View> */}


            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    paddingBottom: 40,
                }}
            >
                <View style={{ paddingHorizontal: 12 }}>
                    {renderDesignations()}
                </View>
            </ScrollView>

            <Modal
                visible={modalVisible}
                animationType="slide"
            >

                <View style={styles.modalContainer}>

                    {/* MODAL HEADER */}

                    <View style={styles.header}>

                        <Text style={styles.headerText}>
                            🎯 Role Configuration
                        </Text>

                        <TouchableOpacity
                            onPress={() => {
                                setSelectedModules([])
                                setSelectedRole(null)
                                setModalVisible(false)
                            }}
                            style={styles.closeIcon}>
                            <Text style={{ fontSize: 18 }}>
                                ❌
                            </Text>
                        </TouchableOpacity>

                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                    >

                        {/* ROLE SECTION */}

                        <Text style={styles.sectionTitle}>
                            👤 Select Role
                        </Text>

                        <View style={styles.grid}>

                            {
                                availableDesignations.map(role => (

                                    <TouchableOpacity
                                        key={role._id}
                                        style={[
                                            styles.card,
                                            selectedRole === role._id &&
                                            styles.selectedCard
                                        ]}

                                        onPress={() => {
                                            fetchModules(role._id)
                                            setSelectedRole(role._id)
                                        }}
                                    >

                                        <Text
                                            style={[
                                                styles.cardText,

                                                selectedRole === role._id &&
                                                {
                                                    color: '#fff'
                                                }
                                            ]}
                                        >
                                            {role.name}
                                        </Text>

                                    </TouchableOpacity>

                                ))
                            }

                        </View>


                        {/* <Text style={styles.sectionTitle}>
                            📱 Bottom Tabs
                         </Text>

                        {
                            ALL_TABS.map(tab => (

                                <TouchableOpacity
                                    key={tab}
                                    style={styles.listItem}
                                    onPress={() =>
                                        toggleItem(
                                            tab,
                                            selectedTabs,
                                            setSelectedTabs
                                        )
                                    }
                                >

                                    <Text style={styles.listText}>

                                        {
                                            selectedTabs.includes(tab)
                                                ?
                                                '✅'
                                                :
                                                '⬜'
                                        }

                                        {' '}
                                        {tab}

                                    </Text>

                                </TouchableOpacity>

                            ))
                        } */}


                        <Text style={styles.sectionTitle}>
                            🧩 Module Permissions
                        </Text>

                        {
                            loading
                                ?
                                <ActivityIndicator
                                    size="large"
                                    color="#4F46E5"
                                    style={{ marginTop: 30 }}
                                />
                                :
                                settingsOption.map((module) => (

                                    <View
                                        key={module.id}
                                        style={styles.moduleWrapper}
                                    >

                                        {/* PARENT */}

                                        <View
                                            style={[
                                                styles.parentModuleCard,
                                                {
                                                    borderLeftColor:
                                                        module.color
                                                }
                                            ]}
                                        >

                                            <View
                                                style={[
                                                    styles.moduleIconBox,
                                                    {
                                                        backgroundColor:
                                                            module.color + '20'
                                                    }
                                                ]}
                                            >

                                                <Text style={styles.moduleEmoji}>
                                                    {module.emoji}
                                                </Text>

                                            </View>

                                            <View style={{ flex: 1 }}>

                                                <Text style={styles.parentTitle}>
                                                    {module.title}
                                                </Text>

                                                <Text style={styles.parentSubtitle}>
                                                    {module.subtitle}
                                                </Text>

                                            </View>

                                        </View>

                                        {/* CHILD MODULES */}

                                        {
                                            module?.children?.length > 0
                                            &&
                                            (
                                                <View style={styles.childContainer}>

                                                    {
                                                        module.children.map(
                                                            (child) => (

                                                                <TouchableOpacity
                                                                    key={child.id}

                                                                    style={[
                                                                        styles.childCard,

                                                                        selectedModules.includes(
                                                                            child.id
                                                                        ) &&
                                                                        styles.selectedModuleCard
                                                                    ]}

                                                                    onPress={() => {
                                                                        console.log('child------->>>>>>>>>', child)
                                                                        toggleModule(child.id)
                                                                    }}>

                                                                    <View
                                                                        style={[
                                                                            styles.childIconBox,
                                                                            {
                                                                                backgroundColor:
                                                                                    child.color + '20'
                                                                            }
                                                                        ]}
                                                                    >

                                                                        <Text style={styles.childEmoji}>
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

                                                                    <Text style={styles.checkbox}>

                                                                        {
                                                                            selectedModules.includes(
                                                                                child.id
                                                                            )
                                                                                ?
                                                                                '✅'
                                                                                :
                                                                                '⬜'
                                                                        }

                                                                    </Text>

                                                                </TouchableOpacity>

                                                            )
                                                        )
                                                    }

                                                </View>
                                            )
                                        }

                                    </View>

                                ))
                        }

                    </ScrollView>

                    {/* FOOTER */}

                    <View style={styles.footer}>

                        <TouchableOpacity
                            style={styles.submitBtn}
                            activeOpacity={0.85}
                            onPress={handleSubmit}
                        >

                            <Text style={styles.btnText}>
                                ✅ Save Configuration
                            </Text>

                        </TouchableOpacity>

                    </View>

                </View>

            </Modal>

        </View>
    );
};

export default RoleBasedUI;

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#F5F7FB'
    },

    topHeader: {
        backgroundColor: '#4F46E5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 32,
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

    configBtn: {
        backgroundColor: '#4F46E5',
        margin: 18,
        paddingVertical: 16,
        borderRadius: 18,
        alignItems: 'center',
        elevation: 4
    },

    configText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700'
    },

    modalContainer: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        padding: 16
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },

    headerText: {
        fontSize: 22,
        fontWeight: '800',
        color: '#111827'
    },

    closeIcon: {
        padding: 6
    },

    sectionTitle: {
        marginTop: 18,
        marginBottom: 12,
        fontWeight: '800',
        fontSize: 17,
        color: '#111827'
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },

    card: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 14,
        marginRight: 10,
        marginBottom: 10,
        elevation: 2
    },

    selectedCard: {
        backgroundColor: '#4F46E5'
    },

    cardText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#111'
    },

    listItem: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 14,
        marginBottom: 10
    },

    listText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827'
    },

    moduleWrapper: {
        marginBottom: 18
    },

    parentModuleCard: {
        backgroundColor: '#fff',
        borderRadius: 18,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderLeftWidth: 5
    },

    moduleIconBox: {
        width: 54,
        height: 54,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14
    },

    moduleEmoji: {
        fontSize: 26
    },

    parentTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#111827'
    },

    parentSubtitle: {
        marginTop: 3,
        color: '#6B7280',
        fontSize: 13
    },

    childContainer: {
        marginTop: 12,
        paddingLeft: 16
    },

    childCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ECECEC'
    },

    selectedModuleCard: {
        borderColor: '#4F46E5',
        backgroundColor: '#EEF2FF'
    },

    childIconBox: {
        width: 45,
        height: 45,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12
    },

    childEmoji: {
        fontSize: 22
    },

    childTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#111827'
    },

    childSubtitle: {
        marginTop: 2,
        color: '#6B7280',
        fontSize: 12
    },

    checkbox: {
        fontSize: 22
    },

    footer: {
        paddingTop: 12,
        paddingBottom: 8
    },

    submitBtn: {
        backgroundColor: '#10B981',
        paddingVertical: 16,
        borderRadius: 18,
        alignItems: 'center'
    },

    btnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '800'
    }

});