import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    TextInput,
    Alert,
    Modal,
    FlatList,
    ActivityIndicator,
    Dimensions,
    LogBox
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getRoleType, getUsers, postRole, postAssignRole, updateEditRole, deleteRole, deleteUserWithRole } from '../../controller/CommonController';

const { width } = Dimensions.get('window');

LogBox.ignoreLogs([
    'Text strings must be rendered within a <Text> component',
]);

const RoleAssignScreen = () => {
    const navigation = useNavigation();
    const [availableDesignations, setAvailableDesignations] = useState([]);
    const [availableUsers, setAvailableUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [roleId, setRoleId] = useState(null);
    const [showUserDropdown, setShowUserDropdown] = useState(false);
    const [designation, setDesignation] = useState('');
    const [showDesignationDropdown, setShowDesignationDropdown] = useState(false);
    const [loadingAssign, setLoadingAssign] = useState(false);
    const [loadingCreateRoleType, setLoadingCreateRoleType] = useState(false);
    const [loadingDeleteAssignment, setLoadingDeleteAssignment] = useState(false);
    const [loadingDeleteRoleType, setLoadingDeleteRoleType] = useState(false);
    const [roleModalVisible, setRoleModalVisible] = useState(false);
    const [newRoleType, setNewRoleType] = useState('');
    const [userModalVisible, setUserModalVisible] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);
    const [manageRolesModalVisible, setManageRolesModalVisible] = useState(false);
    const [editRoleModalVisible, setEditRoleModalVisible] = useState(false);
    const [editingRole, setEditingRole] = useState(null);
    const [editRoleName, setEditRoleName] = useState('');
    const [loading, setLoading] = useState(false);


    // ====================== FETCH FUNCTIONS ======================
    useFocusEffect(
        React.useCallback(() => {
            fetchRoles();
            fetchUsers();
        }, []),
    );


    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await getUsers();
            if (response?.status === 200) {
                setAvailableUsers(response?.data || []);
            } else {
                Alert.alert('Error', 'Failed to load users');
            }
        } catch (error) {
            console.log('Fetch users error:', error);
            Alert.alert('Error', 'Something went wrong while fetching users');
        } finally {
            setLoading(false);
        }
    };


    const fetchRoles = async () => {
        try {
            const response = await getRoleType();
            if (response?.status === 200) {
                setAvailableDesignations(response.data);
            } else {
                Alert.alert('Error', response?.message || 'Failed to load roles');
            }
        } catch (error) {
            console.log('Error fetching roles:', error);
            Alert.alert('Error', 'Something went wrong while loading roles');
        }
    };



    const handleAssignRole = async () => {
        if (!selectedUser || !designation) {
            Alert.alert('Error', 'Please select both User and Designation');
            return;
        }
        setLoadingAssign(true);

        try {
            const payload = {
                roles: [roleId]
            };
            const response = await postAssignRole(selectedUser?._id, payload);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('🎉 Success!', 'Role assigned successfully', [{ text: 'OK' }]);
                fetchUsers()
            } else {
                Alert.alert('Error', response?.data?.message || 'Failed to assign role');
            }

            setSelectedUser(null);
            setDesignation('');
            setRoleId('')
            setShowUserDropdown(false);
            setShowDesignationDropdown(false);

        } catch (error) {
            console.log('Assign error:', error);
            Alert.alert('Error', 'Failed to assign role. Please try again.');
        } finally {
            setLoadingAssign(false);
        }
    };




    // ====================== CREATE NEW ROLE TYPE ======================
    const handleCreateNewRoleType = async () => {
        if (!newRoleType.trim()) {
            Alert.alert('Error', 'Role name cannot be empty');
            return;
        }

        setLoadingCreateRoleType(true);

        try {
            const formdata = { name: newRoleType.trim() };
            const response = await postRole(formdata);

            if (response?.status === 200) {
                Alert.alert('Success', `"${newRoleType}" role added successfully!`);
                setNewRoleType('');
                setRoleModalVisible(false);
                fetchRoles();
            } else {
                Alert.alert('Error', response?.message || 'Failed to create role');
            }
        } catch (err) {
            console.log('Create role error:', err);
            Alert.alert('Error', 'Something went wrong. Please try again.');
        } finally {
            setLoadingCreateRoleType(false);
        }
    };

    const handleDeleteAssignment = (id) => {
        Alert.alert(
            'Delete Assignment',
            'Are you sure you want to delete this role assignment?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        setLoadingDeleteAssignment(true);
                        try {
                            console.log('id&&&&&&', id)
                            const response = await deleteUserWithRole(id);
                            console.log('deleteUserWithRole---->>>>>>>>>>>>>>>>', response)
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('Success', 'Assignment deleted successfully');
                                fetchUsers()
                            }
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete assignment');
                        } finally {
                            setLoadingDeleteAssignment(false);
                        }
                    },
                },
            ]
        );
    };

    // ====================== MANAGE ROLE TYPES (New Modal) ======================
    const openManageRolesModal = () => {
        setManageRolesModalVisible(true);
    };

    const handleDeleteRoleType = (roleId) => {
        Alert.alert(
            'Delete Role Type',
            'Are you sure? This cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        setLoadingDeleteRoleType(true);
                        try {
                            const response = await deleteRole(roleId);
                            if (response?.status === 200 || response?.status === 201) {
                                Alert.alert('Success', 'Role type deleted successfully')
                                fetchRoles()
                            }
                        } catch (err) {
                            Alert.alert('Error', 'Failed to delete role type');
                        } finally {
                            setLoadingDeleteRoleType(false);
                        }
                    },
                },
            ]
        );
    };

    const openEditRoleModal = (role) => {
        setEditingRole(role);
        setEditRoleName(role.name);
        setEditRoleModalVisible(true);
    };

    const handleUpdateRoleType = async () => {
        if (!editRoleName.trim()) {
            Alert.alert('Error', 'Role name cannot be empty');
            return;
        }
        try {
            setLoading(true);
            const payload = {
                name: editRoleName,
            };
            const response = await updateEditRole(editingRole?._id, payload);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('Success', 'Role type updated successfully');
                setEditRoleModalVisible(false);
                setEditingRole(null);
                fetchRoles()
            } else {
                Alert.alert('Alert', response.message);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to update role type');
        } finally {
            setLoading(false);
        }
    };

    const openUserModal = (role) => {
        setSelectedRole(role);
        setUserModalVisible(true);
    };

    const closeUserModal = () => {
        setUserModalVisible(false);
        setSelectedRole(null);
    };



    const renderRoleCard = ({ item }) => (
        <TouchableOpacity
            style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 22,
                padding: 20,
                flexDirection: 'row',
                alignItems: 'flex-start',
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.09,
                shadowRadius: 16,
                elevation: 7,
                position: 'relative',
                marginBottom: 12,
            }}
            onPress={() => openUserModal(item)}
            activeOpacity={0.9}
        >
            {/* Avatar */}
            <View style={{ marginRight: 16 }}>
                <View style={{
                    width: 54,
                    height: 54,
                    borderRadius: 27,
                    backgroundColor: '#4A6CF7',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <Text style={{
                        color: '#FFFFFF',
                        fontSize: 19,
                        fontWeight: '700',
                    }}>
                        {item.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()
                            .slice(0, 2)}
                    </Text>
                </View>
            </View>

            {/* Main Content */}
            <View style={{ flex: 1, paddingRight: 50 }}>

                {/* Name */}
                <Text
                    style={{
                        fontSize: 17.5,
                        fontWeight: '700',
                        color: '#1C1C1E',
                        marginBottom: 6,
                    }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {item.name}
                </Text>

                {/* Email */}
                <Text
                    style={{
                        fontSize: 14.5,
                        color: '#555',
                        marginBottom: 4,
                    }}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                >
                    {item.email}
                </Text>

                {/* Roles Display (Sabse Important - Tere Data ke Hisaab Se) */}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 6 }}>
                    {item.roles && item.roles.length > 0 ? (
                        item.roles.map((role, index) => (
                            <View
                                key={index}
                                style={{
                                    backgroundColor: '#E5EDFF',
                                    paddingHorizontal: 12,
                                    paddingVertical: 4,
                                    borderRadius: 20,
                                    marginRight: 6,
                                    marginBottom: 6,
                                }}
                            >
                                <Text style={{
                                    color: '#4A6CF7',
                                    fontSize: 13,
                                    fontWeight: '600',
                                }}>
                                    {role}
                                </Text>
                            </View>
                        ))
                    ) : (
                        <Text style={{
                            color: '#888',
                            fontSize: 13.5,
                            fontStyle: 'italic',
                        }}>
                            No Role Assigned
                        </Text>
                    )}
                </View>
            </View>

            {item?.userAssignRoleId && (
                <TouchableOpacity
                    style={{
                        position: 'absolute',
                        bottom: 22,
                        right: 16,
                        padding: 8,
                        zIndex: 11,
                    }}
                    onPress={(e) => {
                        e.stopPropagation();
                        console.log('item--------------', item);
                        handleDeleteAssignment(item?.userAssignRoleId);
                    }}
                    disabled={loadingDeleteAssignment}
                >
                    <Text
                        style={{
                            fontSize: 22,
                            color: '#FF3B5C',
                        }}
                    >
                        🗑️
                    </Text>
                </TouchableOpacity>
            )}
        </TouchableOpacity>
    );


    return (
        <SafeAreaProvider style={styles.safeArea}>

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
                        🧑‍💻 Role Assign
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Assign roles and manage permissions
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

            {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Role Assign</Text>
                <View style={{ width: 50 }} />
            </View> */}

            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Top Action Buttons */}
                <View style={styles.topButtonsRow}>
                    <TouchableOpacity
                        style={styles.addRoleTypeButton}
                        onPress={() => setRoleModalVisible(true)}
                        disabled={loadingCreateRoleType}
                    >
                        {loadingCreateRoleType ? (
                            <ActivityIndicator color="#4A6CF7" />
                        ) : (
                            <Text style={styles.addRoleTypeText}>+ Create New Role</Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.manageRolesButton}
                        onPress={openManageRolesModal}
                    >
                        <Text style={styles.manageRolesText}>Manage All Roles</Text>
                    </TouchableOpacity>
                </View>

                {/* Assign Form - Modern Card */}
                <View style={styles.createCard}>
                    <Text style={styles.createTitle}>Assign Role to User</Text>

                    {/* Select User Dropdown (New) */}
                    <TouchableOpacity
                        style={styles.dropdownTrigger}
                        onPress={() => setShowUserDropdown(!showUserDropdown)}
                    >
                        <Text style={[styles.dropdownText, !selectedUser && { color: '#999' }]}>
                            {selectedUser ? selectedUser.name : 'Select User'}
                        </Text>
                        <Text style={styles.dropdownArrow}>
                            {showUserDropdown ? '▲' : '▼'}
                        </Text>
                    </TouchableOpacity>

                    {showUserDropdown && (
                        <View style={styles.dropdownList}>
                            <FlatList
                                data={availableUsers}
                                keyExtractor={(item) => item._id}
                                scrollEnabled={false}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={styles.dropdownItem}
                                        onPress={() => {
                                            console.log('selected item---------', item)
                                            setSelectedUser(item);
                                            setShowUserDropdown(false);
                                        }}
                                    >
                                        <Text style={styles.dropdownItemText}>{item.name}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    )}

                    {/* Select Designation Dropdown */}
                    <TouchableOpacity
                        style={styles.dropdownTrigger}
                        onPress={() => setShowDesignationDropdown(!showDesignationDropdown)}
                    >
                        <Text style={[styles.dropdownText, !designation && { color: '#999' }]}>
                            {designation || 'Select Designation'}
                        </Text>
                        <Text style={styles.dropdownArrow}>
                            {showDesignationDropdown ? '▲' : '▼'}
                        </Text>
                    </TouchableOpacity>

                    {showDesignationDropdown && (
                        <View style={styles.dropdownList}>
                            <FlatList
                                data={availableDesignations}
                                keyExtractor={(item) => item._id}
                                scrollEnabled={false}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={styles.dropdownItem}
                                        onPress={() => {
                                            console.log('item--------------', item)
                                            setRoleId(item?._id)
                                            setDesignation(item.name);
                                            setShowDesignationDropdown(false);
                                        }}
                                    >
                                        <Text style={styles.dropdownItemText}>{item.name}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    )}

                    {/* Assign Button with Loader */}
                    <TouchableOpacity
                        style={[styles.createButton, loadingAssign && { opacity: 0.7 }]}
                        onPress={handleAssignRole}
                        disabled={loadingAssign}
                        activeOpacity={0.85}
                    >
                        {loadingAssign ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <Text style={styles.createButtonText}>Assign Role</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* List Header */}
                <View style={styles.listHeader}>
                    <Text style={styles.listTitle}>
                        Assigned Roles ({availableUsers.length})
                    </Text>
                </View>

                {availableUsers.length > 0 ? (
                    <FlatList
                        data={availableUsers}
                        keyExtractor={(item) => item?._id.toString()}
                        renderItem={renderRoleCard}
                        scrollEnabled={false}
                        contentContainerStyle={styles.listContainer}
                    />
                ) : (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>
                            No roles assigned yet.{'\n'}Select user & designation above
                        </Text>
                    </View>
                )}
            </ScrollView>

            {/* ==================== MODALS ==================== */}

            {/* 1. Create New Role Type Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={roleModalVisible}
                onRequestClose={() => setRoleModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.smallModalContent}>
                        <Text style={styles.modalTitle}>Create New Role Type</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Enter role name"
                            placeholderTextColor="#999"
                            value={newRoleType}
                            onChangeText={setNewRoleType}
                        />
                        <View style={styles.modalButtonRow}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => {
                                    setNewRoleType('');
                                    setRoleModalVisible(false);
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.createModalButton}
                                onPress={handleCreateNewRoleType}
                                disabled={loadingCreateRoleType}
                            >
                                {loadingCreateRoleType ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.createModalButtonText}>Add Role</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* 2. Manage All Role Types Modal (New) */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={manageRolesModalVisible}
                onRequestClose={() => setManageRolesModalVisible(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.manageModalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>All Role Types</Text>
                            <TouchableOpacity
                                onPress={() => setManageRolesModalVisible(false)}
                                style={styles.closeIcon}>
                                <Text style={styles.closeText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={availableDesignations}
                            keyExtractor={(item) => item._id}
                            renderItem={({ item }) => (
                                <View style={styles.roleTypeRow}>
                                    <Text style={styles.roleTypeName}>{item.name}</Text>
                                    <View style={styles.roleActionButtons}>
                                        <TouchableOpacity
                                            style={styles.editBtn}
                                            onPress={() => openEditRoleModal(item)}>
                                            <Text style={styles.editBtnText}>✏️</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.deleteBtn}
                                            onPress={() => handleDeleteRoleType(item._id)}
                                            disabled={loadingDeleteRoleType}>
                                            <Text style={styles.deleteBtnText}>🗑️</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )}
                            ListEmptyComponent={
                                <Text style={styles.emptyText}>No role types found</Text>
                            }
                        />
                    </View>
                </View>
            </Modal>

            {/* 3. Edit Role Type Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={editRoleModalVisible}
                onRequestClose={() => setEditRoleModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.smallModalContent}>
                        <Text style={styles.modalTitle}>Edit Role Type</Text>
                        <TextInput
                            style={styles.modalInput}
                            placeholder="Role name"
                            value={editRoleName}
                            onChangeText={setEditRoleName}
                        />
                        <View style={styles.modalButtonRow}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => {
                                    setEditRoleModalVisible(false);
                                    setEditingRole(null);
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.createModalButton}
                                onPress={handleUpdateRoleType}
                                disabled={loading} >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.createModalButtonText}>Update</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>


            <Modal
                animationType="fade"
                transparent={true}
                visible={userModalVisible}
                onRequestClose={closeUserModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>

                        {/* Header */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>User Details</Text>
                            <TouchableOpacity onPress={closeUserModal} style={styles.closeIcon}>
                                <Text style={styles.closeText}>✕</Text>
                            </TouchableOpacity>
                        </View>

                        {selectedRole && (
                            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>

                                {/* Personal Information Section */}
                                <View style={styles.detailSection}>
                                    <Text style={styles.sectionLabel}>PERSONAL INFORMATION</Text>

                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Name</Text>
                                        <Text style={styles.detailValue}>{selectedRole.name}</Text>
                                    </View>

                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Email</Text>
                                        <Text style={styles.detailValue}>{selectedRole.email}</Text>
                                    </View>

                                    {/* Phone (Agar data mein nahi hai to hide kar sakte hain) */}
                                    {selectedRole.phone && (
                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Phone</Text>
                                            <Text style={styles.detailValue}>{selectedRole.phone}</Text>
                                        </View>
                                    )}

                                    {/* Created Date */}
                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Created At</Text>
                                        <Text style={styles.detailValue}>
                                            {new Date(selectedRole.createdAt).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })}
                                        </Text>
                                    </View>
                                </View>

                                {/* Roles Section - Sabse Important */}
                                <View style={styles.detailSection}>
                                    <Text style={styles.sectionLabel}>ASSIGNED ROLES</Text>

                                    {selectedRole.roles && selectedRole.roles.length > 0 ? (
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
                                            {selectedRole.roles.map((role, index) => (
                                                <View key={index} style={styles.modalBadge}>
                                                    <Text style={styles.modalBadgeText}>{role}</Text>
                                                </View>
                                            ))}
                                        </View>
                                    ) : (
                                        <Text style={{
                                            color: '#888',
                                            fontSize: 15,
                                            fontStyle: 'italic',
                                            marginTop: 8
                                        }}>
                                            No roles assigned yet
                                        </Text>
                                    )}
                                </View>

                                {/* <View style={styles.detailSection}>
                        <Text style={styles.sectionLabel}>OTHER INFORMATION</Text>
                        
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>User ID</Text>
                            <Text style={styles.detailValueHighlight}>{selectedRole._id}</Text>
                        </View>

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Total Roles</Text>
                            <Text style={styles.detailValueHighlight}>
                                {selectedRole.totalRoles || 0}
                            </Text>
                        </View>
                    </View> */}

                            </ScrollView>
                        )}

                        {/* Close Button */}
                        <TouchableOpacity style={styles.modalCloseButton} onPress={closeUserModal}>
                            <Text style={styles.modalCloseButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1 },
    container: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 40 },

    topButtonsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    addRoleTypeButton: {
        flex: 1,
        backgroundColor: '#E5EDFF',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#4A6CF7',
    },
    addRoleTypeText: {
        color: '#4A6CF7',
        fontSize: 16,
        fontWeight: '700',
    },
    manageRolesButton: {
        flex: 1,
        backgroundColor: '#4A6CF7',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
    },
    manageRolesText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },

    createCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 24,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    createTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 20,
    },

    dropdownTrigger: {
        backgroundColor: '#F8F9FA',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1.2,
        borderColor: '#E5E5E5',
        marginBottom: 16,
    },
    dropdownText: { fontSize: 16.5, color: '#1C1C1E', fontWeight: '500' },
    dropdownArrow: { fontSize: 20, color: '#4A6CF7' },
    dropdownList: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 15,
        elevation: 8,
        overflow: 'hidden',
    },
    dropdownItem: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    dropdownItemText: { fontSize: 16.5, color: '#1C1C1E' },

    createButton: {
        backgroundColor: '#4A6CF7',
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 12,
    },
    createButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '700',
    },

    listHeader: {
        marginBottom: 12,
    },
    listTitle: {
        fontSize: 19,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    listContainer: { gap: 16, marginBottom: 10 },

    roleCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.09,
        shadowRadius: 16,
        elevation: 7,
    },
    avatarContainer: { marginRight: 16 },
    avatar: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: '#4A6CF7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' },
    roleInfo: { flex: 1 },
    roleName: { fontSize: 17.5, fontWeight: '700', color: '#1C1C1E' },
    roleEmail: { fontSize: 14.5, color: '#666', marginTop: 3 },
    rolePhone: { fontSize: 13.5, color: '#888', marginTop: 2 },
    designationBadge: {
        backgroundColor: '#E5EDFF',
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 22,
        alignSelf: 'flex-start',
    },
    designationText: { color: '#4A6CF7', fontSize: 13.5, fontWeight: '700' },

    deleteIcon: {
        marginLeft: 12,
        padding: 8,
    },
    deleteIconText: {
        fontSize: 24,
        color: '#FF3B5C',
    },

    emptyState: { alignItems: 'center', marginTop: 60 },
    emptyText: { textAlign: 'center', fontSize: 16, color: '#999', lineHeight: 24 },

    /* Modals */
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.65)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    smallModalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 28,
        width: width - 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.25,
        shadowRadius: 30,
        elevation: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        width: width - 40,
        borderRadius: 28,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 25 },
        shadowOpacity: 0.3,
        shadowRadius: 35,
        elevation: 25,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    modalTitle: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
    closeIcon: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#F8F9FA',
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeText: { fontSize: 22, color: '#4A6CF7', fontWeight: '700' },

    modalScroll: { paddingHorizontal: 24, paddingTop: 10, maxHeight: 420 },

    detailSection: { marginTop: 24 },
    sectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#4A6CF7',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    detailLabel: { fontSize: 15, color: '#666', fontWeight: '500' },
    detailValue: { fontSize: 16, color: '#1C1C1E', fontWeight: '600' },
    detailValueHighlight: {
        fontSize: 16,
        color: '#4A6CF7',
        fontWeight: '700',
        fontFamily: 'monospace',
    },
    modalBadge: {
        backgroundColor: '#E5EDFF',
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 22,
    },
    modalBadgeText: { color: '#4A6CF7', fontSize: 15, fontWeight: '700' },
    modalNote: {
        fontSize: 13,
        color: '#999',
        marginTop: 24,
        marginBottom: 30,
        textAlign: 'center',
        fontStyle: 'italic',
    },
    modalCloseButton: {
        backgroundColor: '#4A6CF7',
        marginHorizontal: 24,
        marginBottom: 24,
        borderRadius: 18,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 20
    },
    modalCloseButtonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },

    modalInput: {
        backgroundColor: '#F8F9FA',
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 17,
        fontSize: 16.5,
        marginVertical: 20,
        borderWidth: 1.2,
        borderColor: '#E5E5E5',
    },
    modalButtonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 14,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#F0F0F0',
        paddingVertical: 17,
        borderRadius: 16,
        alignItems: 'center',
    },
    cancelButtonText: { color: '#666', fontSize: 16.5, fontWeight: '600' },
    createModalButton: {
        flex: 1,
        backgroundColor: '#4A6CF7',
        paddingVertical: 17,
        borderRadius: 16,
        alignItems: 'center',
    },
    createModalButtonText: { color: '#FFFFFF', fontSize: 16.5, fontWeight: '700' },

    /* Manage Roles Modal */
    manageModalContent: {
        backgroundColor: '#FFFFFF',
        width: width - 40,
        borderRadius: 28,
        maxHeight: '80%',
        overflow: 'hidden',
    },
    roleTypeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    roleTypeName: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    roleActionButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    editBtn: { padding: 6 },
    editBtnText: { fontSize: 22 },
    deleteBtn: { padding: 6 },
    deleteBtnText: { fontSize: 22, color: '#FF3B5C' },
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

export default RoleAssignScreen;