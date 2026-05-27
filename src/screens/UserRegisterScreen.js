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
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { deleteUser, getRoleType, getUsers, postRole, postUserRegister } from '../../controller/CommonController';

const { width } = Dimensions.get('window');

const UserRegisterScreen = () => {
  const navigation = useNavigation();
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerModalVisible, setRegisterModalVisible] = useState(false);
  const [userDetailModalVisible, setUserDetailModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isStudent, setIsStudent] = useState(false);


  useFocusEffect(
    React.useCallback(() => {
      fetchUsers();
    }, []),
  );

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getUsers();
      console.log('getUsers------->>>>>>>>>>>', response)
      if (response?.status === 200) {
        setUsers(response?.data || []);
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

  const handleDeleteCard = (Id) => {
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
              const response = await deleteUser(Id)
              if (response?.status === 200 || response?.status === 201) {
                Alert.alert('🎉 Success!', 'User deleted successfully', [{ text: 'OK' }]);
                fetchUsers()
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

  const openUserDetail = (user) => {
    setSelectedUser(user);
    setUserDetailModalVisible(true);
  };

  const handleRegisterUser = async () => {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setRegisterLoading(true);

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      mobile: phone.trim(),
      isStudent: isStudent
    };

    try {
      const response = await postUserRegister(payload);
      console.log('postUserRegister------->>>>>>>>>>>', response)
      if (response?.status === 200) {
        Alert.alert('🎉 Success!', 'User registered successfully!');
        setName('');
        setPhone('');
        setEmail('');
        setRegisterModalVisible(false);
        fetchUsers();
        setIsStudent(false)
      } else {
        Alert.alert('Error', 'Failed to register user');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setRegisterLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderUserCard = ({ item }) => (
    <TouchableOpacity
      style={styles.userCard}
      onPress={() => openUserDetail(item)}
      activeOpacity={0.92}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </Text>
        </View>
      </View>

      <View style={styles.userInfo}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.userName}>{item.name}</Text>
          <TouchableOpacity onPress={() => handleDeleteCard(item._id)}>
            <Text style={styles.deleteText}>🗑️</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.userEmail}>{item.email}</Text>
      </View>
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
            📋 User Registration
          </Text>

          <Text style={styles.headerSubtitle}>
            Manage your profile and account"
          </Text>

        </View>

        <View style={{ width: 35 }} />

      </View>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <TouchableOpacity style={styles.registerButton} onPress={() => setRegisterModalVisible(true)}>
          <Text style={styles.registerButtonText}>+ Register New User</Text>
        </TouchableOpacity>

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Registered Users ({users.length})</Text>
        </View>

        <FlatList
          data={users}
          keyExtractor={(item) => item?._id?.toString()}
          renderItem={renderUserCard}
          scrollEnabled={false}
          contentContainerStyle={styles.listContainer}
        />
      </ScrollView>

      {/* ==================== REGISTER MODAL ==================== */}
      <Modal animationType="fade" transparent={true} visible={registerModalVisible} onRequestClose={() => setRegisterModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Register New User</Text>
              <TouchableOpacity onPress={() => {
                setRegisterModalVisible(false)
                setIsStudent(false)
              }}
                style={styles.closeIcon}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>

              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
              />

              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                maxLength={10}
              />

              <TextInput
                style={styles.input}
                placeholder="Email Address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {/* Checkbox */}

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setIsStudent(!isStudent)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: 12,
                  paddingVertical: 10,
                }}
              >

                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 6,
                    borderWidth: 2,
                    borderColor: '#4F46E5',
                    backgroundColor: isStudent
                      ? '#4F46E5'
                      : '#fff',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12,
                  }}
                >

                  {
                    isStudent &&
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 'bold',
                      }}
                    >
                      ✓
                    </Text>
                  }

                </View>

                <Text
                  style={{
                    fontSize: 15,
                    color: '#222',
                    fontWeight: '600',
                  }}
                >
                  🎓 Register as Student
                </Text>

              </TouchableOpacity>

            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => { setRegisterModalVisible(false); setName(''); setPhone(''); setEmail(''); }}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.registerModalButton, registerLoading && styles.buttonDisabled]}
                onPress={handleRegisterUser}
                disabled={registerLoading}
              >
                {registerLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.registerModalButtonText}>Register User</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ==================== USER DETAIL MODAL ==================== */}
      <Modal animationType="slide" transparent={true} visible={userDetailModalVisible} onRequestClose={() => setUserDetailModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.detailModalContent}>
            <View style={styles.detailModalHeader}>
              <Text style={styles.detailModalTitle}>User Details</Text>
              <TouchableOpacity onPress={() => setUserDetailModalVisible(false)} style={styles.closeIcon}>
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedUser && (
              <ScrollView style={styles.detailBody}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Name</Text>
                  <Text style={styles.detailValue}>{selectedUser.name}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Email</Text>
                  <Text style={styles.detailValue}>{selectedUser.email}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Mobile</Text>
                  <Text style={styles.detailValue}>{selectedUser.mobile}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>User Code</Text>
                  <Text style={styles.detailValue}>{selectedUser.user_code}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Status</Text>
                  <Text style={[styles.detailValue, { color: selectedUser.is_active ? '#34C759' : '#FF3B30' }]}>
                    {selectedUser.is_active ? 'Active' : 'Inactive'}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Created At</Text>
                  <Text style={styles.detailValue}>{formatDate(selectedUser.createdAt)}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Last Updated</Text>
                  <Text style={styles.detailValue}>{formatDate(selectedUser.updatedAt)}</Text>
                </View>
              </ScrollView>
            )}

            <TouchableOpacity style={styles.closeDetailButton} onPress={() => setUserDetailModalVisible(false)}>
              <Text style={styles.closeDetailButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FA' },

  header: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 3,
  },
  backButton: { paddingVertical: 4 },
  // backText: { fontSize: 17, color: '#4A6CF7', fontWeight: '600' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },

  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },

  registerButton: {
    backgroundColor: '#4A6CF7',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#4A6CF7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  registerButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },

  listHeader: { marginBottom: 16 },
  listTitle: { fontSize: 19, fontWeight: '700', color: '#1C1C1E' },
  listContainer: { gap: 14 },

  userCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarContainer: { marginRight: 16 },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#4A6CF7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },

  userInfo: { flex: 1 },
  userName: { fontSize: 17.5, fontWeight: '700', color: '#1C1C1E' },
  userEmail: { fontSize: 14.5, color: '#555', marginTop: 4 },
  userPhone: { fontSize: 14, color: '#666', marginTop: 2 },

  statusContainer: { alignItems: 'center' },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginBottom: 4 },
  statusText: { fontSize: 12, fontWeight: '600', color: '#555' },

  /* Modals */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    width: width - 40,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: { fontSize: 22, fontWeight: '700', color: '#1C1C1E' },
  closeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { fontSize: 20, color: '#4A6CF7', fontWeight: '700' },

  modalBody: { padding: 24, maxHeight: 380 },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 16.5,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  modalFooter: {
    flexDirection: 'row',
    padding: 24,
    paddingTop: 10,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  cancelButtonText: { color: '#666', fontSize: 16.5, fontWeight: '600' },
  registerModalButton: {
    flex: 1,
    backgroundColor: '#4A6CF7',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  registerModalButtonText: { color: '#FFFFFF', fontSize: 16.5, fontWeight: '700' },
  buttonDisabled: { backgroundColor: '#94a3b8' },

  /* Detail Modal */
  detailModalContent: {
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
  detailModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  detailModalTitle: { fontSize: 22, fontWeight: '700' },

  detailBody: { paddingHorizontal: 24, paddingVertical: 10 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  detailLabel: { fontSize: 15.5, color: '#666', fontWeight: '500' },
  detailValue: { fontSize: 16, fontWeight: '600', color: '#1C1C1E', flex: 1, textAlign: 'right' },

  closeDetailButton: {
    backgroundColor: '#4A6CF7',
    margin: 20,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  closeDetailButtonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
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
});

export default UserRegisterScreen;