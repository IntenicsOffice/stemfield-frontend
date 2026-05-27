// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     Modal,
//     TextInput,
//     Alert,
// } from 'react-native';
// import { postUserRegister } from '../../controller/CommonController';

// const RegisterScreen = () => {
//     const [modalVisible, setModalVisible] = useState(false);
//     const [form, setForm] = useState({
//         name: '',
//         email: '',
//         mobile: '',
//         password: '',
//         role: 'USER',
//     });

//     const handleChange = (key, value) => {
//         setForm({ ...form, [key]: value });
//     };

//     const handleRegister = async () => {
//         const { name, email, mobile, password } = form;

//         if (!name || !email || !mobile || !password) {
//             Alert.alert('Error', 'Please fill all fields');
//             return;
//         }
//         const formdata = {
//             name: name,
//             email: email,
//             mobile: mobile,
//             password: password,
//             role: "USER"
//         }
//         const response = await postUserRegister(formdata);
//         console.log('postLogin----------', response)
//         if (response?.status === 200) {
//             Alert.alert('User Registered successfully');
//         } else {
//             Alert.alert('Invalid credentials');
//         }

//         console.log('Register Data:', form);

//         Alert.alert('Success', 'User Registered Successfully ✅');
//         setModalVisible(false);
//     };

//     return (
//         <View style={styles.container}>

//             {/* 🔷 Custom Header */}
//             <View style={styles.header}>
//                 <Text style={styles.headerTitle}>Register 📝</Text>
//             </View>

//             {/* 🔘 Register Button */}
//             <TouchableOpacity
//                 style={styles.registerBtn}
//                 onPress={() => setModalVisible(true)}
//                 activeOpacity={0.8}
//             >
//                 <Text style={styles.btnText}>➕ Create Account</Text>
//             </TouchableOpacity>

//             {/* 🧾 Modal Form */}
//             <Modal visible={modalVisible} animationType="slide" transparent>
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalBox}>

//                         <Text style={styles.modalTitle}>Create Account 📝</Text>

//                         <TextInput
//                             placeholder="Full Name"
//                             style={styles.input}
//                             onChangeText={(val) => handleChange('name', val)}
//                         />

//                         <TextInput
//                             placeholder="Email"
//                             style={styles.input}
//                             keyboardType="email-address"
//                             onChangeText={(val) => handleChange('email', val)}
//                         />

//                         <TextInput
//                             placeholder="Mobile Number"
//                             style={styles.input}
//                             keyboardType="phone-pad"
//                             onChangeText={(val) => handleChange('mobile', val)}
//                         />

//                         <TextInput
//                             placeholder="Password"
//                             style={styles.input}
//                             secureTextEntry
//                             onChangeText={(val) => handleChange('password', val)}
//                         />

//                         {/* 🔘 Buttons */}
//                         <View style={styles.modalBtns}>
//                             <TouchableOpacity
//                                 style={styles.cancelBtn}
//                                 onPress={() => setModalVisible(false)}
//                             >
//                                 <Text style={styles.cancelText}>Cancel</Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={styles.submitBtn}
//                                 onPress={handleRegister}
//                             >
//                                 <Text style={styles.submitText}>Register</Text>
//                             </TouchableOpacity>
//                         </View>

//                     </View>
//                 </View>
//             </Modal>

//         </View>
//     );
// };

// export default RegisterScreen;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#f1f5f9',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },

//     header: {
//         position: 'absolute',
//         top: 0,
//         width: '100%',
//         paddingVertical: 18,
//         backgroundColor: '#ffffff',
//         alignItems: 'center',
//         borderBottomWidth: 1,
//         borderColor: '#e2e8f0',
//     },

//     headerTitle: {
//         fontSize: 20,
//         fontWeight: '700',
//         color: '#0f172a',
//     },

//     registerBtn: {
//         backgroundColor: '#3b82f6',
//         paddingVertical: 14,
//         paddingHorizontal: 28,
//         borderRadius: 14,
//         elevation: 4,
//     },

//     btnText: {
//         color: '#fff',
//         fontSize: 16,
//         fontWeight: '600',
//     },

//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.4)',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },

//     modalBox: {
//         width: '85%',
//         backgroundColor: '#ffffff',
//         borderRadius: 18,
//         padding: 20,
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: '700',
//         marginBottom: 15,
//         textAlign: 'center',
//         color: '#0f172a',
//     },

//     input: {
//         borderWidth: 1,
//         borderColor: '#e2e8f0',
//         borderRadius: 10,
//         padding: 12,
//         marginBottom: 12,
//         backgroundColor: '#f8fafc',
//     },

//     modalBtns: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginTop: 10,
//     },

//     cancelBtn: {
//         flex: 1,
//         padding: 12,
//         borderRadius: 10,
//         backgroundColor: '#e2e8f0',
//         marginRight: 8,
//         alignItems: 'center',
//     },

//     submitBtn: {
//         flex: 1,
//         padding: 12,
//         borderRadius: 10,
//         backgroundColor: '#22c55e',
//         marginLeft: 8,
//         alignItems: 'center',
//     },

//     cancelText: {
//         color: '#334155',
//         fontWeight: '600',
//     },

//     submitText: {
//         color: '#fff',
//         fontWeight: '700',
//     },
// });

// import React, { useState } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     Modal,
//     TextInput,
//     Alert,
//     KeyboardAvoidingView,
//     Platform,
//     ScrollView,
//     StatusBar,
// } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation } from '@react-navigation/native';
// import { useFocusEffect } from '@react-navigation/native';
// import { getUsers } from '../../controller/CommonController';



// const RegisterScreen = () => {
//     const navigation = useNavigation();
//     const [modalVisible, setModalVisible] = useState(false);
//     const [loading, setLoading] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [users, setUsers] = useState([]);
//     const [form, setForm] = useState({
//         name: '',
//         email: '',
//         mobile: '',
//         password: '',
//     });



//   useFocusEffect(
//     React.useCallback(() => {
//       fetchUsers();
//     }, [])
//   );


//     const handleChange = (key, value) => {
//         setForm(prev => ({ ...prev, [key]: value }));
//         setErrors(prev => ({ ...prev, [key]: '' }));
//     };

//     const validateForm = () => {
//         const newErrors = {};
//         if (!form.name.trim()) newErrors.name = 'Name is required';
//         if (!form.email.trim()) newErrors.email = 'Email is required';
//         else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email';
//         if (!form.mobile.trim()) newErrors.mobile = 'Mobile is required';
//         else if (!/^\d{10}$/.test(form.mobile)) newErrors.mobile = '10 digits required';
//         if (!form.password) newErrors.password = 'Password is required';
//         else if (form.password.length < 6) newErrors.password = 'Min 6 characters';

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };


//     const fetchUsers = async () => {
//         setLoading(true);

//         try {
//             const response = await getUsers();
//             console.log("response:", response);

//             if (response?.status === 200) {
//                 setUsers(response?.data || []);
//             } else {
//                 console.log("Failed response:", response);
//             }

//         } catch (error) {
//             console.log("Fetch error:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleRegister = async () => {
//         if (!validateForm()) {
//             Alert.alert('Error', 'Please fix the errors');
//             return;
//         }

//         setLoading(true);

//         const payload = {
//             name: form.name.trim(),
//             email: form.email.trim(),
//             mobile: form.mobile.trim(),
//             password: form.password,
//             role: 'USER',
//         };

//         try {
//             const response = await postUserRegister(payload); // ← yahan apna API call
//             if (response?.status === 200) {
//                 Alert.alert('Success', 'Account created 🎉');
//                 setModalVisible(false);
//                 setForm({ name: '', email: '', mobile: '', password: '' });
//             } else {
//                 Alert.alert('Error', response?.message || 'Failed');
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Network issue');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const logout = async () => {
//         try {
//             await AsyncStorage.removeItem('accessToken');
//             navigation.replace('Login');
//         } catch (e) {
//             console.log('Logout error:', e);
//         }
//     };

//     const handleLogout = () => {
//         Alert.alert('Logout', 'Are you sure?', [
//             { text: 'Cancel', style: 'cancel' },
//             {
//                 text: 'Yes', onPress: () => {
//                     logout()
//                 }
//             },
//         ]);
//     };

//     return (
//         <View style={styles.container}>
//             <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

//             <View style={styles.header}>
//                 <View style={styles.headerLeft} />

//                 <Text style={styles.headerTitle}>Register</Text>

//                 <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//                     <Text style={styles.logoutText}>🔓 Logout</Text>
//                 </TouchableOpacity>
//             </View>

//             {/* Main Content - Dark Theme */}
//             <View style={styles.content}>
//                 <TouchableOpacity
//                     style={styles.ctaButton}
//                     activeOpacity={0.85}
//                     onPress={() => setModalVisible(true)}
//                 >
//                     <Text style={styles.ctaText}>📝 Register New User</Text>
//                 </TouchableOpacity>
//             </View>

//             {/* ─── Modal (same dark theme inputs) ─── */}
//             <Modal
//                 visible={modalVisible}
//                 animationType="slide"
//                 transparent={true}
//                 onRequestClose={() => setModalVisible(false)}
//             >
//                 <KeyboardAvoidingView
//                     behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//                     style={{ flex: 1 }}
//                 >
//                     <View style={styles.modalOverlay}>
//                         <ScrollView
//                             contentContainerStyle={styles.modalContent}
//                             keyboardShouldPersistTaps="handled"
//                         >
//                             <View style={styles.modalBox}>
//                                 <Text style={styles.modalTitle}>Create Account</Text>
//                                 <Text style={styles.modalSubtitle}>Enter your details below</Text>

//                                 {/* Inputs with dark theme */}
//                                 <View style={styles.inputWrapper}>
//                                     <Text style={styles.inputLabel}>Full Name</Text>
//                                     <TextInput
//                                         style={[styles.input, errors.name && styles.inputError]}
//                                         placeholder="John Doe"
//                                         placeholderTextColor="#94a3b8"
//                                         value={form.name}
//                                         onChangeText={val => handleChange('name', val)}
//                                         autoCapitalize="words"
//                                     />
//                                     {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
//                                 </View>

//                                 <View style={styles.inputWrapper}>
//                                     <Text style={styles.inputLabel}>Email</Text>
//                                     <TextInput
//                                         style={[styles.input, errors.email && styles.inputError]}
//                                         placeholder="example@email.com"
//                                         placeholderTextColor="#94a3b8"
//                                         keyboardType="email-address"
//                                         autoCapitalize="none"
//                                         value={form.email}
//                                         onChangeText={val => handleChange('email', val)}
//                                     />
//                                     {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
//                                 </View>

//                                 <View style={styles.inputWrapper}>
//                                     <Text style={styles.inputLabel}>Mobile Number</Text>
//                                     <TextInput
//                                         style={[styles.input, errors.mobile && styles.inputError]}
//                                         placeholder="9876543210"
//                                         placeholderTextColor="#94a3b8"
//                                         keyboardType="phone-pad"
//                                         maxLength={10}
//                                         value={form.mobile}
//                                         onChangeText={val => handleChange('mobile', val)}
//                                     />
//                                     {errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}
//                                 </View>

//                                 <View style={styles.inputWrapper}>
//                                     <Text style={styles.inputLabel}>Password</Text>
//                                     <TextInput
//                                         style={[styles.input, errors.password && styles.inputError]}
//                                         placeholder="••••••••"
//                                         placeholderTextColor="#94a3b8"
//                                         secureTextEntry
//                                         value={form.password}
//                                         onChangeText={val => handleChange('password', val)}
//                                     />
//                                     {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
//                                 </View>

//                                 <View style={styles.buttonRow}>
//                                     <TouchableOpacity
//                                         style={styles.cancelButton}
//                                         onPress={() => setModalVisible(false)}
//                                         disabled={loading}
//                                     >
//                                         <Text style={styles.cancelText}>Cancel</Text>
//                                     </TouchableOpacity>

//                                     <TouchableOpacity
//                                         style={[styles.registerButton, loading && styles.registerButtonDisabled]}
//                                         onPress={handleRegister}
//                                         disabled={loading}
//                                     >
//                                         <Text style={styles.registerButtonText}>
//                                             {loading ? 'Creating...' : 'Register'}
//                                         </Text>
//                                     </TouchableOpacity>
//                                 </View>
//                             </View>
//                         </ScrollView>
//                     </View>
//                 </KeyboardAvoidingView>
//             </Modal>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#0f172a', // dark slate
//     },

//     /* ─── White Header ─── */
//     header: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         backgroundColor: '#ffffff',
//         // paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 8 : 44,
//         paddingHorizontal: 20,
//         paddingBottom: 16,
//         borderBottomWidth: 1,
//         borderBottomColor: '#e2e8f0',
//     },
//     headerLeft: {
//         width: 60, // balance ke liye
//     },
//     headerTitle: {
//         fontSize: 22,
//         fontWeight: '700',
//         color: '#1e293b',
//     },
//     logoutButton: {
//         paddingVertical: 8,
//         paddingHorizontal: 12,
//     },
//     logoutText: {
//         color: '#ef4444', // red for logout
//         fontSize: 16,
//         fontWeight: '600',
//     },

//     /* ─── Dark Content ─── */
//     content: {
//         justifyContent: 'center',
//         paddingHorizontal: 32,
//         top: 20
//     },
//     welcomeTitle: {
//         fontSize: 32,
//         fontWeight: 'bold',
//         color: '#e2e8f0',
//         marginBottom: 12,
//     },
//     welcomeSubtitle: {
//         fontSize: 16,
//         color: '#94a3b8',
//         marginBottom: 48,
//         textAlign: 'center',
//     },
//     ctaButton: {
//         backgroundColor: '#6366f1',
//         paddingVertical: 16,
//         paddingHorizontal: 48,
//         borderRadius: 16,
//         elevation: 8,
//         shadowColor: '#6366f1',
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.4,
//         shadowRadius: 10,
//     },
//     ctaText: {
//         color: 'white',
//         fontSize: 18,
//         fontWeight: '700',
//         textAlign: 'center'
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(15, 23, 42, 0.85)',
//         justifyContent: 'center',
//     },
//     modalContent: {
//         flexGrow: 1,
//         justifyContent: 'center',
//         paddingVertical: 40,
//     },
//     modalBox: {
//         marginHorizontal: 24,
//         backgroundColor: '#1e293b',
//         borderRadius: 24,
//         padding: 28,
//         borderWidth: 1,
//         borderColor: '#334155',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 10 },
//         shadowOpacity: 0.5,
//         shadowRadius: 20,
//         elevation: 15,
//     },
//     modalTitle: {
//         fontSize: 26,
//         fontWeight: 'bold',
//         color: '#e2e8f0',
//         textAlign: 'center',
//     },
//     modalSubtitle: {
//         fontSize: 15,
//         color: '#94a3b8',
//         textAlign: 'center',
//         marginTop: 4,
//         marginBottom: 32,
//     },

//     inputWrapper: {
//         marginBottom: 20,
//     },
//     inputLabel: {
//         fontSize: 14,
//         fontWeight: '600',
//         color: '#cbd5e1',
//         marginBottom: 6,
//     },
//     input: {
//         backgroundColor: '#334155',
//         borderWidth: 1,
//         borderColor: '#475569',
//         borderRadius: 14,
//         paddingHorizontal: 16,
//         paddingVertical: 14,
//         fontSize: 16,
//         color: '#e2e8f0',
//     },
//     inputError: {
//         borderColor: '#f87171',
//         borderWidth: 1.5,
//     },
//     errorText: {
//         color: '#f87171',
//         fontSize: 13,
//         marginTop: 4,
//         marginLeft: 4,
//     },

//     buttonRow: {
//         flexDirection: 'row',
//         marginTop: 16,
//         gap: 12,
//     },
//     cancelButton: {
//         flex: 1,
//         paddingVertical: 16,
//         borderRadius: 14,
//         backgroundColor: '#475569',
//         alignItems: 'center',
//     },
//     cancelText: {
//         color: '#e2e8f0',
//         fontSize: 16,
//         fontWeight: '600',
//     },

//     registerButton: {
//         flex: 1,
//         paddingVertical: 16,
//         borderRadius: 14,
//         backgroundColor: '#6366f1',
//         alignItems: 'center',
//     },
//     registerButtonDisabled: {
//         opacity: 0.6,
//     },
//     registerButtonText: {
//         color: 'white',
//         fontSize: 16,
//         fontWeight: '700',
//     },

//     loginLinkContainer: {
//         marginTop: 24,
//         alignItems: 'center',
//     },
//     loginLinkText: {
//         fontSize: 15,
//         color: '#94a3b8',
//     },
//     loginLinkBold: {
//         color: '#a5b4fc',
//         fontWeight: '600',
//     },
// });

// export default RegisterScreen;

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Image
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { deleteUser, getUsers, postUserRegister } from '../../controller/CommonController';

const RegisterScreen = () => {
  const navigation = useNavigation();

  const [modalVisible, setModalVisible] = useState(false);           // register form modal
  const [detailModalVisible, setDetailModalVisible] = useState(false); // user detail modal
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
  });

  // Fetch users on screen focus
  useFocusEffect(
    useCallback(() => {
      fetchUsers();
    }, [])
  );

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getUsers();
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


  // Edit handler
  const handleEditUser = (user) => {
    setForm({
      name: user.name || '',
      email: user.email || '',
      mobile: user.mobile || '',
      password: '', // password usually blank rakhte hain edit mein (change karna optional)
    });
    setIsEditMode(true);
    setEditingUserId(user._id);
    setModalVisible(true);
  };


  // Register handler ko modify karo (edit ke liye alag logic)
  const handleRegisters = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please correct the fields');
      return;
    }

    setLoading(true);

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      password: form.password, // agar edit mein password change nahi kar rahe to empty bhej sakte ho
      role: 'USER',
    };

    try {
      let response;

      if (isEditMode) {
        // Edit API call (tumhare controller mein updateUser function bana lena)
        // response = await updateUse(editingUserId, payload); // ← yeh function banao
      } else {
        response = await postUserRegister(payload);
      }

      if (response?.status === 200) {
        Alert.alert(
          'Success',
          isEditMode ? 'User updated successfully' : 'User registered successfully'
        );
        setModalVisible(false);
        setForm({ name: '', email: '', mobile: '', password: '' });
        setIsEditMode(false);
        setEditingUserId(null);
        fetchUsers(); // refresh list
      } else {
        Alert.alert('Error', response?.message || 'Operation failed');
      }
    } catch (err) {
      Alert.alert('Error', 'Network error');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.mobile.trim()) newErrors.mobile = 'Mobile is required';
    else if (!/^\d{10}$/.test(form.mobile)) newErrors.mobile = '10 digits required';
    if (!form.password) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Min 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDeleteUser = (userId) => {
    Alert.alert(
      'Delete User',
      'Are you sure you want to delete this user? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await deleteUser(userId); 
              if (response?.status === 200) {
                Alert.alert('Success', 'User deleted successfully');
                fetchUsers();
              } else {
                Alert.alert('Error', 'Failed to delete user');
              }
            } catch (err) {
              Alert.alert('Error', 'Network error');
              console.log(err);
            }
          },
        },
      ]
    );
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please correct the fields');
      return;
    }

    setLoading(true);

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      password: form.password,
      role: 'USER',
    };

    try {
      const response = await postUserRegister(payload);
      if (response?.status === 200) {
        Alert.alert('Success', 'User registered successfully');
        setModalVisible(false);
        setForm({ name: '', email: '', mobile: '', password: '' });
        fetchUsers(); // refresh list
      } else {
        Alert.alert('Error', response?.message || 'Registration failed');
      }
    } catch (err) {
      Alert.alert('Error', 'Network error');
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const openUserDetail = (user) => {
    setSelectedUser(user);
    setDetailModalVisible(true);
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('accessToken');
      navigation.replace('Login');
    } catch (e) {
      console.log('Logout error:', e);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Yes', onPress: logout },
    ]);
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* White Header */}
      {/* <View style={styles.header}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={{ width: 250, height: 50 ,left:20 }}
        />
      </View> */}
      <View style={styles.header}>
        {/* Left: Back Button */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={styles.backArrow}>←</Text>

        </TouchableOpacity>

        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
          // resizeMode="contain"
        />

        <View style={{ width: 50 }} />
      </View>

      {/* Main Content */}
      <ScrollView style={styles.scrollContainer}>
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.ctaText}>📝 Register New User</Text>
        </TouchableOpacity>

        {/* Users List */}
        <View style={styles.usersSection}>
          <Text style={styles.sectionTitle}>Registered Users</Text>

          {loading ? (
            <Text style={styles.loadingText}>Loading users...</Text>
          ) : users.length === 0 ? (
            <Text style={styles.noDataText}>No users found</Text>
          ) : (
            users?.map(user => (
              <TouchableOpacity
                key={user._id}
                style={styles.userCard}
                activeOpacity={0.8}
                onPress={() => openUserDetail(user)}
              >
                <Text style={styles.cardName}>{user.name}</Text>
                <Text style={styles.cardEmail}>{user.email}</Text>
                <Text style={styles.cardMobile}>+91 {user.mobile}</Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.cardRole}>{user.role}</Text>
                  <Text
                    style={[
                      styles.cardStatus,
                      { color: user.is_active ? '#10b981' : '#ef4444' },
                    ]}
                  >
                    {user.is_active ? 'Active' : 'Inactive'}
                  </Text>
                </View>

                {/* Edit & Delete Buttons */}
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => handleEditUser(user)}
                  >
                    <Text style={styles.actionText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDeleteUser(user._id)}
                  >
                    <Text style={styles.actionText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Register Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={styles.modalOverlay}>
            <ScrollView
              contentContainerStyle={styles.modalContent}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.modalBox}>
                <Text style={styles.modalTitle}>
                  {isEditMode ? 'Edit User' : 'Create New User'}
                </Text>
                {/* Form fields */}
                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={[styles.input, errors.name && styles.inputError]}
                    placeholder="Write Name"
                    placeholderTextColor="#94a3b8"
                    value={form.name}
                    onChangeText={val => handleChange('name', val)}
                    autoCapitalize="words"
                  />
                  {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Email</Text>
                  <TextInput
                    style={[styles.input, errors.email && styles.inputError]}
                    placeholder="Write Email"
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={val => handleChange('email', val)}
                  />
                  {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Mobile Number</Text>
                  <TextInput
                    style={[styles.input, errors.mobile && styles.inputError]}
                    placeholder="Write mobile Number"
                    placeholderTextColor="#94a3b8"
                    keyboardType="phone-pad"
                    maxLength={10}
                    value={form.mobile}
                    onChangeText={val => handleChange('mobile', val)}
                  />
                  {errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}
                </View>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputLabel}>Password</Text>
                  <TextInput
                    style={[styles.input, errors.password && styles.inputError]}
                    placeholder="••••••••"
                    placeholderTextColor="#94a3b8"
                    secureTextEntry
                    value={form.password}
                    onChangeText={val => handleChange('password', val)}
                  />
                  {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                </View>

                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => setModalVisible(false)}
                    disabled={loading}
                  >
                    <Text style={styles.cancelText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.registerButton, loading && styles.registerButtonDisabled]}
                    onPress={handleRegister}
                    disabled={loading}
                  >
                    <Text style={styles.registerButtonText}>
                      {loading ? 'Creating...' : 'Register'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* User Detail Modal */}
      <Modal
        visible={detailModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDetailModalVisible(false)}
      >
        <View style={styles.detailModalOverlay}>
          <View style={styles.detailModalContent}>
            <Text style={styles.detailModalTitle}>User Information</Text>

            {selectedUser && (
              <ScrollView style={{ maxHeight: 420 }}>
                <DetailItem label="ID" value={selectedUser._id} />
                <DetailItem label="Name" value={selectedUser.name} />
                <DetailItem label="Email" value={selectedUser.email} />
                <DetailItem label="Mobile" value={selectedUser.mobile} />
                <DetailItem label="User Code" value={selectedUser.user_code || 'N/A'} />
                <DetailItem label="Role" value={selectedUser.role} />
                <DetailItem label="Active" value={selectedUser.is_active ? 'Yes' : 'No'} />
                <DetailItem
                  label="Created"
                  value={new Date(selectedUser.createdAt).toLocaleString('en-IN')}
                />
                <DetailItem
                  label="Last Updated"
                  value={new Date(selectedUser.updatedAt).toLocaleString('en-IN')}
                />
                {/* Password ko security ke liye hide kar sakte ho */}
                {/* <DetailItem label="Password (hashed)" value={selectedUser.password} /> */}
              </ScrollView>
            )}

            <TouchableOpacity
              style={styles.closeDetailButton}
              onPress={() => setDetailModalVisible(false)}
            >
              <Text style={styles.closeDetailText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaProvider>
  );
};

// Helper for detail modal rows
const DetailItem = ({ label, value }) => (
  <View style={styles.detailItem}>
    <Text style={styles.detailLabel}>{label}:</Text>
    <Text style={styles.detailValue}>{value || 'N/A'}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // header: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   backgroundColor: '#ffffff',
  //   paddingHorizontal: 10,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#e2e8f0',
  // },
  headerLeft: { width: 60 },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
  },
  logoutButton: {
    paddingVertical: 8,
    right: 20
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: '600',
  },

  scrollContainer: {
    flex: 1,
    padding: 20,
  },
  ctaButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 6,
  },
  ctaText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  usersSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: '#ffffff',   // white background
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',       // light gray border
  },
  cardName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 4,
  },
  cardEmail: {
    fontSize: 15,
    color: '#94a3b8',
    marginBottom: 4,
  },
  cardMobile: {
    fontSize: 15,
    color: '#94a3b8',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardRole: {
    fontSize: 14,
    color: '#a5b4fc',
    fontWeight: '600',
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  loadingText: {
    color: '#94a3b8',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  noDataText: {
    color: '#94a3b8',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },

  // Register Modal styles (same as before)
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    justifyContent: 'center',
  },
  modalContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  modalBox: {
    marginHorizontal: 24,
    backgroundColor: '#1e293b',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: '#334155',
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputWrapper: { marginBottom: 20 },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#e2e8f0',
  },
  inputError: {
    borderColor: '#f87171',
    borderWidth: 1.5,
  },
  errorText: {
    color: '#f87171',
    fontSize: 13,
    marginTop: 4,
    marginLeft: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#475569',
    alignItems: 'center',
  },
  cancelText: {
    color: '#e2e8f0',
    fontSize: 16,
    fontWeight: '600',
  },
  registerButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#6366f1',
    alignItems: 'center',
  },
  registerButtonDisabled: { opacity: 0.6 },
  registerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  // Detail Modal
  detailModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  detailModalContent: {
    width: '90%',
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  detailModalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#e2e8f0',
    textAlign: 'center',
    marginBottom: 20,
  },
  detailItem: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  detailLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 15,
    color: '#e2e8f0',
    lineHeight: 22,
  },
  closeDetailButton: {
    marginTop: 20,
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeDetailText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: '#3b82f6', // blue
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#ef4444', // red
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',    
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    height: 60,                          
  },

  logo: {
    width: 250,
    height: 50,
  },

  backButton: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 25,
  },

  backArrow: {
    fontSize: 34,        
    color: '#1F2937',     
    fontWeight: '500',
  },
});

export default RegisterScreen;