// import React, { useCallback, useState } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     TextInput,
//     ScrollView,
//     Alert,
//     StatusBar,
//     Modal,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import {
//     useFocusEffect,
//     useNavigation
// } from '@react-navigation/native';
// import {
//     getClass,
//     getStudentDetails,
//     getStudentList,
//     postStudentMoreDetails,
//     postStudentRegistration
// } from '../../controller/CommonController';

// export default function StudentRegistrationScreen() {
//     const navigation = useNavigation();
//     const [loading, setLoading] = useState(false);
//     const [classes, setClasses] = useState([]);
//     const [selectedClass, setSelectedClass] = useState('');
//     const [studentName, setStudentName] = useState('');
//     const [fatherName, setFatherName] = useState('');
//     const [mobile, setMobile] = useState('');
//     const [modalVisible, setModalVisible] = useState(false);
//     const [studentData, setStudentData] = useState([]);
//     const [searchText, setSearchText] = useState('');
//     const [detailModal, setDetailModal] = useState(false);
//     const [selectedStudent, setSelectedStudent] = useState(null);
//     const [firstName, setFirstName] = useState('');
//     const [lastName, setLastName] = useState('');
//     const [gender, setGender] = useState('');
//     const [dob, setDob] = useState('');
//     const [bloodGroup, setBloodGroup] = useState('');
//     const [aadhaarNumber, setAadhaarNumber] = useState('');
//     const [religion, setReligion] = useState('');
//     const [category, setCategory] = useState('');
//     const [selectedStudentt, setSelectedStudentt] = useState(null);
//     const [modalVisiblle, setModalVisiblle] = useState(false);
//     const [profilePhoto, setProfilePhoto] = useState('');
//     const [nationality, setNationality] = useState('Indian');
//     const [admissionDate, setAdmissionDate] = useState('');
//     const [admissionStatus, setAdmissionStatus] = useState('pending');
//     const [profileCompleted, setProfileCompleted] = useState(false);
//     const [isActive, setIsActive] = useState(true);

//     // FETCH STUDENTS

//     const fetchStudentList = async () => {
//         setLoading(true);
//         try {
//             const response = await getStudentList();
//             if (response?.status == '200') {
//                 setStudentData(response?.data);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Failed to load students');
//         } finally {
//             setLoading(false);
//         }
//     };


//     const fetchStudentDetails = async (id) => {
//         setLoading(true);
//         try {
//             const response = await getStudentDetails(id);
//             console.log('getStudentDetails--->>>>>>', response)
//             if (response?.status == '200') {
//                 setSelectedStudentt(response.data);
//                 setModalVisiblle(true);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (error) {
//             console.log("Error fetching student details:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     // FETCH CLASSES
//     const fetchClasses = async () => {
//         setLoading(true);
//         try {
//             const response = await getClass();
//             if (response?.status == '200') {
//                 const formattedClasses = [
//                     {
//                         label: 'Select Class',
//                         value: ''
//                     },
//                     ...response?.data.map((item) => ({
//                         label: item.name,
//                         value: item._id
//                     }))
//                 ];
//                 setClasses(formattedClasses);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Failed to load classes');
//         } finally {
//             setLoading(false);
//         }
//     };

//     useFocusEffect(
//         useCallback(() => {
//             fetchClasses();
//             fetchStudentList();
//         }, [])
//     );

//     // REGISTER STUDENT

//     const handleSubmit = async () => {
//         if (!selectedClass) {
//             return Alert.alert('Validation', 'Please select class');
//         }
//         if (!studentName) {
//             return Alert.alert('Validation', 'Please enter student name');
//         }

//         const payload = {
//             name: studentName,
//             father_name: fatherName,
//             mobile: mobile,
//             class_id: selectedClass
//         };

//         try {
//             const response = await postStudentRegistration(payload);
//             if (
//                 response?.status === 200 ||
//                 response?.status === 201
//             ) {
//                 Alert.alert('🎉 Success', 'Student registered successfully');
//                 fetchStudentList();
//                 setSelectedClass('');
//                 setStudentName('');
//                 setFatherName('');
//                 setMobile('');
//                 setModalVisible(false);
//             } else { Alert.alert('Error', response?.message || 'Registration failed') }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong');
//         }
//     };

//     // SAVE PROFILE

//     const saveStudentProfile = async () => {
//         const payload = {
//             user: selectedStudent?._id,
//             first_name: firstName,
//             last_name: lastName,
//             gender: gender,
//             dob: dob,
//             blood_group: bloodGroup,
//             aadhaar_number: aadhaarNumber,
//             religion: religion,
//             category: category,
//             // profile_photo: profilePhoto,
//             // nationality: nationality,
//             // admission_date: admissionDate,
//             // admission_status: admissionStatus,
//             // profile_completed: profileCompleted,
//             // is_active: isActive
//         };
//         console.log('student profile payload----->>>>', payload);
//         try {
//             const response = await postStudentMoreDetails(payload);
//             console.log('postStudentMoreDetails--->>>>>>', response)
//             if (
//                 response?.status === 200 ||
//                 response?.status === 201
//             ) {
//                 Alert.alert('✅ Success', `Profile updated for ${selectedStudent?.name}`);
//                 setDetailModal(false);
//             } else { Alert.alert('Error', response?.message || 'Registration failed') }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong');
//         }

//     };

//     // RENDER STUDENTS

//     const renderStudents = () => {

//         if (!studentData || studentData.length === 0) {
//             return (
//                 <View
//                     style={{ marginTop: 40, alignItems: 'center' }}>
//                     <Text
//                         style={{
//                             fontSize: 18,
//                             color: '#888',
//                             fontWeight: '600',
//                         }}>
//                         😔 No Students Found
//                     </Text>
//                 </View>
//             );
//         }

//         const filteredStudents =
//             studentData.filter((item) => {

//                 const search =
//                     searchText.toLowerCase();

//                 return (

//                     item?.name
//                         ?.toLowerCase()
//                         .includes(search)

//                     ||

//                     item?.email
//                         ?.toLowerCase()
//                         .includes(search)

//                     ||

//                     item?.mobile
//                         ?.includes(search)

//                     ||

//                     item?.user_code
//                         ?.toLowerCase()
//                         .includes(search)
//                 );
//             });

//         return (

//             <ScrollView
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{
//                     paddingHorizontal: 16,
//                     paddingBottom: 120,
//                     paddingTop: 10,
//                 }}
//             >

//                 {/* SEARCH */}

//                 <View
//                     style={{
//                         flexDirection: 'row',
//                         alignItems: 'center',
//                         backgroundColor: '#fff',
//                         marginBottom: 18,
//                         borderRadius: 16,
//                         paddingHorizontal: 14,
//                         height: 56,
//                         elevation: 3,
//                         borderWidth: 1,
//                         borderColor: '#EEF2FF',
//                     }}
//                 >

//                     <Text
//                         style={{
//                             fontSize: 18,
//                             marginRight: 10,
//                         }}
//                     >
//                         🔍
//                     </Text>

//                     <TextInput
//                         placeholder="Search student..."
//                         placeholderTextColor="#999"
//                         value={searchText}
//                         onChangeText={setSearchText}
//                         style={{
//                             flex: 1,
//                             fontSize: 15,
//                             color: '#111',
//                         }}
//                     />

//                 </View>

//                 {/* TOTAL */}

//                 <Text
//                     style={{
//                         fontSize: 15,
//                         fontWeight: '700',
//                         color: '#4F46E5',
//                         marginBottom: 14,
//                     }}
//                 >
//                     👨‍🎓 Total Students:
//                     {' '}
//                     {filteredStudents.length}
//                 </Text>

//                 {
//                     filteredStudents.map((item, index) => (

//                         <TouchableOpacity
//                             key={item?._id || index}
//                             onPress={() => {
//                                 console.log('Student pressed--->>>', item)
//                                 fetchStudentDetails(item?._id);
//                             }}
//                             style={{
//                                 backgroundColor: '#fff',
//                                 borderRadius: 20,
//                                 padding: 16,
//                                 marginBottom: 16,
//                                 elevation: 4,
//                                 borderWidth: 1,
//                                 borderColor: '#EEF2FF',
//                             }}>
//                             <View
//                                 style={{
//                                     flexDirection: 'row',
//                                     alignItems: 'center',
//                                 }}
//                             >

//                                 <View
//                                     style={{
//                                         width: 34,
//                                         height: 34,
//                                         borderRadius: 17,
//                                         backgroundColor: '#4F46E5',
//                                         justifyContent: 'center',
//                                         alignItems: 'center',
//                                         marginRight: 12,
//                                     }}
//                                 >

//                                     <Text
//                                         style={{
//                                             color: '#fff',
//                                             fontWeight: '800',
//                                         }}
//                                     >
//                                         {index + 1}
//                                     </Text>

//                                 </View>

//                                 <View
//                                     style={{
//                                         width: 58,
//                                         height: 58,
//                                         borderRadius: 29,
//                                         backgroundColor: '#EEF2FF',
//                                         justifyContent: 'center',
//                                         alignItems: 'center',
//                                         marginRight: 14,
//                                     }}
//                                 >

//                                     <Text
//                                         style={{
//                                             fontSize: 24,
//                                         }}
//                                     >
//                                         👨‍🎓
//                                     </Text>

//                                 </View>

//                                 <View style={{ flex: 1 }}>

//                                     <Text
//                                         style={{
//                                             fontSize: 17,
//                                             fontWeight: '800',
//                                             color: '#111827',
//                                         }}
//                                     >
//                                         {item?.name}
//                                     </Text>

//                                     <Text
//                                         style={{
//                                             fontSize: 13,
//                                             color: '#6B7280',
//                                             marginTop: 3,
//                                         }}
//                                     >
//                                         🆔 {item?.user_code}
//                                     </Text>

//                                 </View>

//                             </View>

//                             {/* DETAILS */}

//                             <View
//                                 style={{
//                                     marginTop: 14,
//                                 }}
//                             >

//                                 <Text
//                                     style={{
//                                         fontSize: 14,
//                                         color: '#374151',
//                                         marginBottom: 8,
//                                     }}
//                                 >
//                                     📧 {item?.email}
//                                 </Text>

//                                 <Text
//                                     style={{
//                                         fontSize: 14,
//                                         color: '#374151',
//                                     }}
//                                 >
//                                     📱 {item?.mobile}
//                                 </Text>

//                             </View>

//                             {/* ADD MORE BUTTON */}

//                             <TouchableOpacity
//                                 activeOpacity={0.85}
//                                 onPress={() => {
//                                     setSelectedStudent(item);
//                                     setDetailModal(true);
//                                 }}
//                                 style={{
//                                     marginTop: 16,
//                                     backgroundColor: '#EEF2FF',
//                                     paddingVertical: 12,
//                                     borderRadius: 14,
//                                     alignItems: 'center',
//                                 }}
//                             >

//                                 <Text
//                                     style={{
//                                         color: '#4F46E5',
//                                         fontSize: 15,
//                                         fontWeight: '700',
//                                     }}
//                                 >
//                                     + Add More Details
//                                 </Text>

//                             </TouchableOpacity>

//                         </TouchableOpacity>
//                     ))
//                 }

//             </ScrollView>
//         );
//     };

//     return (

//         <View style={styles.container}>

//             <StatusBar
//                 backgroundColor="#4F46E5"
//                 barStyle="light-content"
//             />

//             {/* HEADER */}

//             <View style={styles.header}>

//                 <TouchableOpacity
//                     style={styles.backBtn}
//                     onPress={() => navigation.goBack()}
//                 >

//                     <Text style={{ ...styles.backEmoji, top: -3 }}>
//                         ←
//                     </Text>

//                 </TouchableOpacity>

//                 <View style={styles.headerContent}>

//                     <Text style={styles.headerTitle}>
//                         🎓 Student Registration
//                     </Text>

//                     <Text style={styles.headerSubtitle}>
//                         Manage student records easily
//                     </Text>

//                 </View>

//                 <View style={{ width: 42 }} />

//             </View>

//             {renderStudents()}


//             <Modal
//                 visible={modalVisible}
//                 animationType="slide"
//                 transparent={true}>

//                 <View style={styles.modalContainer}>

//                     <View style={styles.modalContent}>

//                         <View style={styles.modalHeader}>

//                             <Text style={styles.modalTitle}>
//                                 🎓 Register Student
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => {
//                                     setModalVisible(false);
//                                 }}
//                             >

//                                 <Text style={styles.closeText}>
//                                     ✖
//                                 </Text>

//                             </TouchableOpacity>

//                         </View>

//                         <ScrollView>

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🏫 Select Class
//                                 </Text>

//                                 <View style={styles.pickerContainer}>

//                                     <Picker
//                                         selectedValue={selectedClass}
//                                         onValueChange={(val) => {
//                                             setSelectedClass(val);
//                                         }}
//                                     >

//                                         {
//                                             classes?.map((cls) => (

//                                                 <Picker.Item
//                                                     key={cls.value}
//                                                     label={cls.label}
//                                                     value={cls.value}
//                                                 />
//                                             ))
//                                         }

//                                     </Picker>

//                                 </View>

//                             </View>

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     👨‍🎓 Student Name
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter student name"
//                                     value={studentName}
//                                     onChangeText={setStudentName}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     👨 Father Name
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter father name"
//                                     value={fatherName}
//                                     onChangeText={setFatherName}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     📱 Mobile Number
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter mobile number"
//                                     keyboardType="phone-pad"
//                                     maxLength={10}
//                                     value={mobile}
//                                     onChangeText={setMobile}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             <TouchableOpacity
//                                 style={styles.submitBtn}
//                                 onPress={handleSubmit}
//                             >

//                                 <Text style={styles.submitText}>
//                                     ✅ Register Student
//                                 </Text>

//                             </TouchableOpacity>

//                         </ScrollView>

//                     </View>

//                 </View>

//             </Modal>


//             <Modal
//                 visible={detailModal}
//                 animationType="slide"
//                 transparent={true}
//             >

//                 <View style={styles.modalContainer}>

//                     <View style={styles.modalContent}>

//                         {/* HEADER */}

//                         <View style={styles.modalHeader}>

//                             <View>

//                                 <Text style={styles.modalTitle}>
//                                     👨‍🎓 Student Profile
//                                 </Text>

//                                 <Text
//                                     style={{
//                                         color: '#666',
//                                         marginTop: 4,
//                                     }}
//                                 >
//                                     {selectedStudent?.name}
//                                 </Text>

//                             </View>

//                             <TouchableOpacity
//                                 onPress={() => {
//                                     setDetailModal(false);
//                                 }}
//                             >

//                                 <Text style={styles.closeText}>
//                                     ✖
//                                 </Text>

//                             </TouchableOpacity>

//                         </View>

//                         <ScrollView
//                             showsVerticalScrollIndicator={false}
//                         >

//                             {/* FIRST NAME */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     👤 First Name
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter first name"
//                                     value={firstName}
//                                     onChangeText={setFirstName}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* LAST NAME */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     👤 Last Name
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter last name"
//                                     value={lastName}
//                                     onChangeText={setLastName}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* GENDER */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🚻 Gender
//                                 </Text>

//                                 <View style={styles.pickerContainer}>

//                                     <Picker
//                                         selectedValue={gender}
//                                         onValueChange={(val) => {
//                                             setGender(val);
//                                         }}
//                                     >

//                                         <Picker.Item
//                                             label="Select Gender"
//                                             value=""
//                                         />

//                                         <Picker.Item
//                                             label="Male"
//                                             value="male"
//                                         />

//                                         <Picker.Item
//                                             label="Female"
//                                             value="female"
//                                         />

//                                         <Picker.Item
//                                             label="Other"
//                                             value="other"
//                                         />

//                                     </Picker>

//                                 </View>

//                             </View>

//                             {/* DOB */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🎂 Date of Birth
//                                 </Text>

//                                 <TextInput
//                                     placeholder="DD/MM/YYYY"
//                                     value={dob}
//                                     onChangeText={setDob}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* PROFILE PHOTO */}

//                             {/* <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🖼️ Profile Photo URL
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Paste image URL"
//                                     value={profilePhoto}
//                                     onChangeText={setProfilePhoto}
//                                     style={styles.input}
//                                 />

//                             </View> */}

//                             {/* BLOOD GROUP */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🩸 Blood Group
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter blood group"
//                                     value={bloodGroup}
//                                     onChangeText={setBloodGroup}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* AADHAAR */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🪪 Aadhaar Number
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter Aadhaar number"
//                                     keyboardType="numeric"
//                                     maxLength={12}
//                                     value={aadhaarNumber}
//                                     onChangeText={setAadhaarNumber}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* RELIGION */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🛕 Religion
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter religion"
//                                     value={religion}
//                                     onChangeText={setReligion}
//                                     style={styles.input}
//                                 />

//                             </View>

//                             {/* CATEGORY */}

//                             <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     📚 Category
//                                 </Text>

//                                 <View style={styles.pickerContainer}>

//                                     <Picker
//                                         selectedValue={category}
//                                         onValueChange={(val) => {
//                                             setCategory(val);
//                                         }}
//                                     >

//                                         <Picker.Item
//                                             label="Select Category"
//                                             value=""
//                                         />

//                                         <Picker.Item
//                                             label="GEN"
//                                             value="GEN"
//                                         />

//                                         <Picker.Item
//                                             label="OBC"
//                                             value="OBC"
//                                         />

//                                         <Picker.Item
//                                             label="SC"
//                                             value="SC"
//                                         />

//                                         <Picker.Item
//                                             label="ST"
//                                             value="ST"
//                                         />

//                                         <Picker.Item
//                                             label="EWS"
//                                             value="EWS"
//                                         />

//                                         <Picker.Item
//                                             label="OTHER"
//                                             value="OTHER"
//                                         />

//                                     </Picker>

//                                 </View>

//                             </View>

//                             {/* NATIONALITY */}

//                             {/* <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🌍 Nationality
//                                 </Text>

//                                 <TextInput
//                                     placeholder="Enter nationality"
//                                     value={nationality}
//                                     onChangeText={setNationality}
//                                     style={styles.input}
//                                 />

//                             </View> */}

//                             {/* ADMISSION DATE */}

//                             {/* <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     🗓️ Admission Date
//                                 </Text>

//                                 <TextInput
//                                     placeholder="DD/MM/YYYY"
//                                     value={admissionDate}
//                                     onChangeText={setAdmissionDate}
//                                     style={styles.input}
//                                 />

//                             </View> */}

//                             {/* ADMISSION STATUS */}

//                             {/* <View style={styles.card}>

//                                 <Text style={styles.label}>
//                                     📌 Admission Status
//                                 </Text>

//                                 <View style={styles.pickerContainer}>

//                                     <Picker
//                                         selectedValue={admissionStatus}
//                                         onValueChange={(val) => {
//                                             setAdmissionStatus(val);
//                                         }}
//                                     >

//                                         <Picker.Item
//                                             label="Pending"
//                                             value="pending"
//                                         />

//                                         <Picker.Item
//                                             label="Active"
//                                             value="active"
//                                         />

//                                         <Picker.Item
//                                             label="Suspended"
//                                             value="suspended"
//                                         />

//                                         <Picker.Item
//                                             label="Dropout"
//                                             value="dropout"
//                                         />

//                                         <Picker.Item
//                                             label="Passout"
//                                             value="passout"
//                                         />

//                                     </Picker>

//                                 </View>

//                             </View> */}

//                             {/* PROFILE COMPLETED */}

//                             {/* <View
//                                 style={styles.switchCard}
//                             >

//                                 <Text style={styles.switchLabel}>
//                                     ✅ Profile Completed
//                                 </Text>

//                                 <Switch
//                                     value={profileCompleted}
//                                     onValueChange={
//                                         setProfileCompleted
//                                     }
//                                     trackColor={{
//                                         false: '#ccc',
//                                         true: '#4F46E5'
//                                     }}
//                                 />

//                             </View> */}

//                             {/* ACTIVE STATUS */}

//                             {/* <View
//                                 style={styles.switchCard}
//                             >

//                                 <Text style={styles.switchLabel}>
//                                     🟢 Active Status
//                                 </Text>

//                                 <Switch
//                                     value={isActive}
//                                     onValueChange={setIsActive}
//                                     trackColor={{
//                                         false: '#ccc',
//                                         true: '#10B981'
//                                     }}
//                                 />

//                             </View> */}

//                             {/* SAVE BUTTON */}

//                             <TouchableOpacity
//                                 style={styles.submitBtn}
//                                 activeOpacity={0.85}
//                                 onPress={saveStudentProfile}
//                             >

//                                 <Text style={styles.submitText}>
//                                     💾 Save Student Profile
//                                 </Text>

//                             </TouchableOpacity>

//                         </ScrollView>

//                     </View>

//                 </View>

//             </Modal>


//             <Modal
//                 visible={modalVisiblle}
//                 animationType="slide"
//                 transparent={true}
//                 onRequestClose={() => setModalVisiblle(false)}>
//                 <View
//                     style={{
//                         flex: 1,
//                         backgroundColor: "rgba(0,0,0,0.5)",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         paddingHorizontal: 15,
//                     }}
//                 >
//                     <View
//                         style={{
//                             width: "100%",
//                             maxHeight: "85%",
//                             backgroundColor: "#fff",
//                             borderRadius: 20,
//                             overflow: "hidden",
//                         }}
//                     >

//                         {/* Header */}
//                         <View
//                             style={{
//                                 padding: 18,
//                                 borderBottomWidth: 1,
//                                 borderBottomColor: "#E5E7EB",
//                                 backgroundColor: "#2563EB",
//                             }}
//                         >
//                             <Text
//                                 style={{
//                                     fontSize: 20,
//                                     fontWeight: "700",
//                                     color: "#fff",
//                                     textAlign: "center",
//                                 }}
//                             >
//                                 Student Details
//                             </Text>
//                         </View>

//                         {/* Scrollable Content */}
//                         <ScrollView
//                             showsVerticalScrollIndicator={false}
//                             contentContainerStyle={{
//                                 padding: 18,
//                                 paddingBottom: 30,
//                             }}
//                         >

//                             {/* Name */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text
//                                     style={{
//                                         fontSize: 13,
//                                         color: "#6B7280",
//                                         marginBottom: 4,
//                                         fontWeight: "600",
//                                     }}
//                                 >
//                                     Name
//                                 </Text>

//                                 <Text
//                                     style={{
//                                         fontSize: 16,
//                                         color: "#111827",
//                                         fontWeight: "500",
//                                     }}
//                                 >
//                                     {selectedStudentt?.studentProfile?.first_name}{" "}
//                                     {selectedStudentt?.studentProfile?.last_name}
//                                 </Text>
//                             </View>

//                             {/* Gender */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Gender
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.gender}
//                                 </Text>
//                             </View>

//                             {/* DOB */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     DOB
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.dob?.split("T")[0]}
//                                 </Text>
//                             </View>

//                             {/* Blood Group */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Blood Group
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.blood_group}
//                                 </Text>
//                             </View>

//                             {/* Aadhaar */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Aadhaar Number
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.aadhaar_number}
//                                 </Text>
//                             </View>

//                             {/* Category */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Category
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.category}
//                                 </Text>
//                             </View>

//                             {/* Religion */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Religion
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.religion}
//                                 </Text>
//                             </View>

//                             {/* Nationality */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Nationality
//                                 </Text>

//                                 <Text style={{ fontSize: 16, color: "#111827" }}>
//                                     {selectedStudentt?.studentProfile?.nationality}
//                                 </Text>
//                             </View>

//                             {/* Admission Status */}
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4 }}>
//                                     Admission Status
//                                 </Text>

//                                 <Text
//                                     style={{
//                                         fontSize: 16,
//                                         color:
//                                             selectedStudentt?.studentProfile?.admission_status === "pending"
//                                                 ? "orange"
//                                                 : "green",
//                                         fontWeight: "600",
//                                     }}
//                                 >
//                                     {selectedStudentt?.studentProfile?.admission_status}
//                                 </Text>
//                             </View>

//                         </ScrollView>

//                         {/* Footer Button */}
//                         <View
//                             style={{
//                                 padding: 15,
//                                 borderTopWidth: 1,
//                                 borderTopColor: "#E5E7EB",
//                             }}
//                         >
//                             <TouchableOpacity
//                                 onPress={() => setModalVisiblle(false)}
//                                 style={{
//                                     backgroundColor: "#2563EB",
//                                     paddingVertical: 14,
//                                     borderRadius: 12,
//                                     alignItems: "center",
//                                 }}
//                             >
//                                 <Text
//                                     style={{
//                                         color: "#fff",
//                                         fontSize: 16,
//                                         fontWeight: "600",
//                                     }}
//                                 >
//                                     Close
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                     </View>
//                 </View>
//             </Modal>


//         </View>
//     );
// }

// const styles = StyleSheet.create({

//     container: {
//         flex: 1,
//         backgroundColor: '#F5F7FB'
//     },

//     header: {
//         backgroundColor: '#4F46E5',
//         paddingTop: 12,
//         paddingBottom: 22,
//         paddingHorizontal: 18,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         borderBottomLeftRadius: 28,
//         borderBottomRightRadius: 28,
//         elevation: 6
//     },

//     backBtn: {
//         width: 42,
//         height: 42,
//         borderRadius: 21,
//         backgroundColor: 'rgba(255,255,255,0.18)',
//         alignItems: 'center',
//         justifyContent: 'center'
//     },

//     backEmoji: {
//         color: '#fff',
//         fontSize: 24,
//         fontWeight: '700'
//     },

//     headerContent: {
//         alignItems: 'center',
//         flex: 1
//     },

//     headerTitle: {
//         color: '#fff',
//         fontSize: 22,
//         fontWeight: '800'
//     },

//     headerSubtitle: {
//         color: 'rgba(255,255,255,0.82)',
//         fontSize: 12,
//         marginTop: 5,
//         textAlign: 'center'
//     },

//     openBtn: {
//         backgroundColor: '#4F46E5',
//         margin: 16,
//         height: 56,
//         borderRadius: 18,
//         alignItems: 'center',
//         justifyContent: 'center',
//         elevation: 5
//     },

//     openBtnText: {
//         color: '#fff',
//         fontSize: 17,
//         fontWeight: '700'
//     },

//     modalContainer: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.45)',
//         justifyContent: 'flex-end'
//     },

//     modalContent: {
//         backgroundColor: '#F5F7FB',
//         borderTopLeftRadius: 28,
//         borderTopRightRadius: 28,
//         padding: 18,
//         maxHeight: '90%'
//     },

//     modalHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 16
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: '800',
//         color: '#111'
//     },

//     closeText: {
//         fontSize: 22,
//         color: '#666'
//     },

//     card: {
//         backgroundColor: '#fff',
//         borderRadius: 18,
//         padding: 16,
//         marginBottom: 18,
//         elevation: 4
//     },

//     label: {
//         fontSize: 15,
//         fontWeight: '700',
//         color: '#1E293B',
//         marginBottom: 12
//     },

//     pickerContainer: {
//         borderWidth: 1,
//         borderColor: '#E2E8F0',
//         borderRadius: 14,
//         overflow: 'hidden',
//         backgroundColor: '#F8FAFC'
//     },

//     input: {
//         borderWidth: 1,
//         borderColor: '#E2E8F0',
//         borderRadius: 14,
//         paddingHorizontal: 16,
//         height: 55,
//         fontSize: 15,
//         color: '#111',
//         backgroundColor: '#F8FAFC'
//     },

//     switchCard: {
//         backgroundColor: '#fff',
//         borderRadius: 18,
//         padding: 16,
//         marginBottom: 18,
//         elevation: 4,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//     },

//     switchLabel: {
//         fontSize: 15,
//         fontWeight: '700',
//         color: '#111827'
//     },

//     submitBtn: {
//         backgroundColor: '#4F46E5',
//         height: 58,
//         borderRadius: 18,
//         alignItems: 'center',
//         justifyContent: 'center',
//         marginTop: 10,
//         marginBottom: 25,
//         elevation: 5
//     },

//     submitText: {
//         color: '#fff',
//         fontSize: 17,
//         fontWeight: '700'
//     }
// });

// import React, { useCallback, useState } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     TextInput,
//     ScrollView,
//     Alert,
//     StatusBar,
//     Modal,
//     Switch,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';
// import {
//     useFocusEffect,
//     useNavigation
// } from '@react-navigation/native';
// import {
//     getClass,
//     getStudentDetails,
//     getStudentList,
//     postStudentAddress,
//     postStudentMoreDetails,
//     postStudentRegistration
// } from '../../controller/CommonController';

// export default function StudentRegistrationScreen() {
//     const navigation = useNavigation();
//     const [loading, setLoading] = useState(false);
//     const [classes, setClasses] = useState([]);
//     const [selectedClass, setSelectedClass] = useState('');
//     const [studentName, setStudentName] = useState('');
//     const [fatherName, setFatherName] = useState('');
//     const [mobile, setMobile] = useState('');
//     const [modalVisible, setModalVisible] = useState(false);
//     const [studentData, setStudentData] = useState([]);
//     const [searchText, setSearchText] = useState('');
//     const [detailModal, setDetailModal] = useState(false);
//     const [selectedStudent, setSelectedStudent] = useState(null);
//     const [firstName, setFirstName] = useState('');
//     const [lastName, setLastName] = useState('');
//     const [gender, setGender] = useState('');
//     const [dob, setDob] = useState('');
//     const [bloodGroup, setBloodGroup] = useState('');
//     const [aadhaarNumber, setAadhaarNumber] = useState('');
//     const [religion, setReligion] = useState('');
//     const [category, setCategory] = useState('');
//     const [selectedStudentt, setSelectedStudentt] = useState(null);
//     const [modalVisiblle, setModalVisiblle] = useState(false);
//     const [addressModal, setAddressModal] = useState(false);
//     const [currentAddressLine1, setCurrentAddressLine1] = useState('');
//     const [currentAddressLine2, setCurrentAddressLine2] = useState('');
//     const [currentCity, setCurrentCity] = useState('');
//     const [currentState, setCurrentState] = useState('');
//     const [currentCountry, setCurrentCountry] = useState('India');
//     const [currentPincode, setCurrentPincode] = useState('');
//     const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(false);


//     const fetchStudentList = async () => {
//         setLoading(true);
//         try {
//             const response = await getStudentList();
//             if (response?.status == '200') {
//                 setStudentData(response?.data);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Failed to load students');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const fetchStudentDetails = async (id) => {
//         setLoading(true);
//         try {
//             const response = await getStudentDetails(id);
//             console.log('getStudentDetails--->>>>>>', response);
//             if (response?.status == '200') {
//                 setSelectedStudentt(response.data);
//                 setModalVisiblle(true);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (error) {
//             console.log("Error fetching student details:", error);
//         } finally {
//             setLoading(false);
//         }
//     };


//     const fetchClasses = async () => {
//         setLoading(true);
//         try {
//             const response = await getClass();
//             if (response?.status == '200') {
//                 const formattedClasses = [
//                     {
//                         label: 'Select Class',
//                         value: ''
//                     },
//                     ...response?.data.map((item) => ({
//                         label: item.name,
//                         value: item._id
//                     }))
//                 ];
//                 setClasses(formattedClasses);
//             } else {
//                 throw new Error(response?.message);
//             }
//         } catch (err) {
//             Alert.alert('Error', 'Failed to load classes');
//         } finally {
//             setLoading(false);
//         }
//     };

//     useFocusEffect(
//         useCallback(() => {
//             fetchClasses();
//             fetchStudentList();
//         }, [])
//     );


//     const handleSubmit = async () => {
//         if (!selectedClass) {
//             return Alert.alert('Validation', 'Please select class');
//         }
//         if (!studentName) {
//             return Alert.alert('Validation', 'Please enter student name');
//         }

//         const payload = {
//             name: studentName,
//             father_name: fatherName,
//             mobile: mobile,
//             class_id: selectedClass
//         };

//         try {
//             const response = await postStudentRegistration(payload);
//             if (
//                 response?.status === 200 ||
//                 response?.status === 201
//             ) {
//                 Alert.alert('🎉 Success', 'Student registered successfully');
//                 fetchStudentList();
//                 resetRegistrationForm();
//                 setModalVisible(false);
//             } else {
//                 Alert.alert('Error', response?.message || 'Registration failed');
//             }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong');
//         }
//     };

//     const resetRegistrationForm = () => {
//         setSelectedClass('');
//         setStudentName('');
//         setFatherName('');
//         setMobile('');
//     };

//     const saveStudentProfile = async () => {
//         const payload = {
//             user: selectedStudent?._id,
//             first_name: firstName,
//             last_name: lastName,
//             gender: gender,
//             dob: dob,
//             blood_group: bloodGroup,
//             aadhaar_number: aadhaarNumber,
//             religion: religion,
//             category: category,
//         };
//         console.log('student profile payload----->>>>', payload);
//         try {
//             const response = await postStudentMoreDetails(payload);
//             console.log('postStudentMoreDetails--->>>>>>', response);
//             if (
//                 response?.status === 200 ||
//                 response?.status === 201
//             ) {
//                 Alert.alert('✅ Success', `Profile updated for ${selectedStudent?.name}`);
//                 setDetailModal(false);
//                 resetProfileForm();
//             } else {
//                 Alert.alert('Error', response?.message || 'Update failed');
//             }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong');
//         }
//     };

//     const resetProfileForm = () => {
//         setFirstName('');
//         setLastName('');
//         setGender('');
//         setDob('');
//         setBloodGroup('');
//         setAadhaarNumber('');
//         setReligion('');
//         setCategory('');
//     };

//     const saveStudentAddress = async () => {
//         if (!currentAddressLine1 || !currentCity || !currentState || !currentPincode) {
//             return Alert.alert('Validation', 'Please fill all required address fields');
//         }

//         const payload = {
//             user: selectedStudent?._id,
//             current_address_line_1: currentAddressLine1,
//             current_address_line_2: currentAddressLine2,
//             current_city: currentCity,
//             current_state: currentState,
//             current_country: currentCountry,
//             current_pincode: currentPincode,
//             same_as_current_address: sameAsCurrentAddress,
//         };

//         console.log('student address payload----->>>>', payload);

//         try {
//             const response = await postStudentAddress(payload);
//             console.log('postStudentAddress--->>>>>>', response);
//             if (response?.status === 200 || response?.status === 201) {
//                 Alert.alert('✅ Success', `Address saved for ${selectedStudent?.name}`);
//                 setAddressModal(false);
//                 resetAddressForm();
//             } else {
//                 Alert.alert('Error', 'Failed to save address');
//             }
//         } catch (error) {
//             Alert.alert('Error', 'Something went wrong');
//         }
//     };

//     const resetAddressForm = () => {
//         setCurrentAddressLine1('');
//         setCurrentAddressLine2('');
//         setCurrentCity('');
//         setCurrentState('');
//         setCurrentCountry('India');
//         setCurrentPincode('');
//         setSameAsCurrentAddress(false);
//     };

//     const renderStudents = () => {
//         if (!studentData || studentData.length === 0) {
//             return (
//                 <View style={{ marginTop: 40, alignItems: 'center' }}>
//                     <Text style={{ fontSize: 18, color: '#888', fontWeight: '600' }}>
//                         😔 No Students Found
//                     </Text>
//                 </View>
//             );
//         }

//         const filteredStudents = studentData.filter((item) => {
//             const search = searchText.toLowerCase();
//             return (
//                 item?.name?.toLowerCase().includes(search) ||
//                 item?.email?.toLowerCase().includes(search) ||
//                 item?.mobile?.includes(search) ||
//                 item?.user_code?.toLowerCase().includes(search)
//             );
//         });

//         return (
//             <ScrollView
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{
//                     paddingHorizontal: 16,
//                     paddingBottom: 120,
//                     paddingTop: 10,
//                 }}
//             >
//                 <View style={{
//                     flexDirection: 'row',
//                     alignItems: 'center',
//                     backgroundColor: '#fff',
//                     marginBottom: 18,
//                     borderRadius: 16,
//                     paddingHorizontal: 14,
//                     height: 56,
//                     elevation: 3,
//                     borderWidth: 1,
//                     borderColor: '#EEF2FF',
//                 }}>
//                     <Text style={{ fontSize: 18, marginRight: 10 }}>🔍</Text>
//                     <TextInput
//                         placeholder="Search student..."
//                         placeholderTextColor="#999"
//                         value={searchText}
//                         onChangeText={setSearchText}
//                         style={{ flex: 1, fontSize: 15, color: '#111' }}
//                     />
//                 </View>

//                 <Text style={{
//                     fontSize: 15,
//                     fontWeight: '700',
//                     color: '#4F46E5',
//                     marginBottom: 14,
//                 }}>
//                     👨‍🎓 Total Students: {filteredStudents.length}
//                 </Text>

//                 {filteredStudents.map((item, index) => (
//                     <TouchableOpacity
//                         key={item?._id || index}
//                         onPress={() => fetchStudentDetails(item?._id)}
//                         style={{
//                             backgroundColor: '#fff',
//                             borderRadius: 20,
//                             padding: 16,
//                             marginBottom: 16,
//                             elevation: 4,
//                             borderWidth: 1,
//                             borderColor: '#EEF2FF',
//                         }}
//                     >
//                         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                             <View style={{
//                                 width: 34, height: 34, borderRadius: 17,
//                                 backgroundColor: '#4F46E5', justifyContent: 'center',
//                                 alignItems: 'center', marginRight: 12
//                             }}>
//                                 <Text style={{ color: '#fff', fontWeight: '800' }}>{index + 1}</Text>
//                             </View>

//                             <View style={{
//                                 width: 58, height: 58, borderRadius: 29,
//                                 backgroundColor: '#EEF2FF', justifyContent: 'center',
//                                 alignItems: 'center', marginRight: 14
//                             }}>
//                                 <Text style={{ fontSize: 24 }}>👨‍🎓</Text>
//                             </View>

//                             <View style={{ flex: 1 }}>
//                                 <Text style={{ fontSize: 17, fontWeight: '800', color: '#111827' }}>
//                                     {item?.name}
//                                 </Text>
//                                 <Text style={{ fontSize: 13, color: '#6B7280', marginTop: 3 }}>
//                                     🆔 {item?.user_code}
//                                 </Text>
//                             </View>
//                         </View>

//                         <View style={{ marginTop: 14 }}>
//                             <Text style={{ fontSize: 14, color: '#374151', marginBottom: 8 }}>
//                                 📧 {item?.email}
//                             </Text>
//                             <Text style={{ fontSize: 14, color: '#374151' }}>
//                                 📱 {item?.mobile}
//                             </Text>
//                         </View>

//                         <TouchableOpacity
//                             activeOpacity={0.85}
//                             onPress={() => {
//                                 setSelectedStudent(item);
//                                 setDetailModal(true);
//                             }}
//                             style={{
//                                 marginTop: 16,
//                                 backgroundColor: '#EEF2FF',
//                                 paddingVertical: 12,
//                                 borderRadius: 14,
//                                 alignItems: 'center',
//                             }}
//                         >
//                             <Text style={{ color: '#4F46E5', fontSize: 15, fontWeight: '700' }}>
//                                 + Add More Details
//                             </Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             activeOpacity={0.85}
//                             onPress={() => {
//                                 setSelectedStudent(item);
//                                 setAddressModal(true);
//                             }}
//                             style={{
//                                 marginTop: 10,
//                                 backgroundColor: '#E0F2FE',
//                                 paddingVertical: 12,
//                                 borderRadius: 14,
//                                 alignItems: 'center',
//                             }}
//                         >
//                             <Text style={{ color: '#0369A1', fontSize: 15, fontWeight: '700' }}>
//                                 📍 Add Address
//                             </Text>
//                         </TouchableOpacity>
//                     </TouchableOpacity>
//                 ))}
//             </ScrollView>
//         );
//     };

//     return (
//         <View style={styles.container}>
//             <StatusBar backgroundColor="#4F46E5" barStyle="light-content" />

//             <View style={styles.header}>
//                 <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
//                     <Text style={styles.backEmoji}>←</Text>
//                 </TouchableOpacity>

//                 <View style={styles.headerContent}>
//                     <Text style={styles.headerTitle}>🎓 Student Registration</Text>
//                     <Text style={styles.headerSubtitle}>Manage student records easily</Text>
//                 </View>

//                 <View style={{ width: 42 }} />
//             </View>

//             {renderStudents()}

//             <Modal visible={modalVisible} animationType="slide" transparent={true}>
//                 <View style={styles.modalContainer}>
//                     <View style={styles.modalContent}>
//                         <View style={styles.modalHeader}>
//                             <Text style={styles.modalTitle}>🎓 Register Student</Text>
//                             <TouchableOpacity onPress={() => setModalVisible(false)}>
//                                 <Text style={styles.closeText}>✖</Text>
//                             </TouchableOpacity>
//                         </View>

//                         <ScrollView>
//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🏫 Select Class</Text>
//                                 <View style={styles.pickerContainer}>
//                                     <Picker selectedValue={selectedClass} onValueChange={setSelectedClass}>
//                                         {classes?.map((cls) => (
//                                             <Picker.Item key={cls.value} label={cls.label} value={cls.value} />
//                                         ))}
//                                     </Picker>
//                                 </View>
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>👨‍🎓 Student Name</Text>
//                                 <TextInput placeholder="Enter student name" value={studentName} onChangeText={setStudentName} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>👨 Father Name</Text>
//                                 <TextInput placeholder="Enter father name" value={fatherName} onChangeText={setFatherName} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>📱 Mobile Number</Text>
//                                 <TextInput placeholder="Enter mobile number" keyboardType="phone-pad" maxLength={10} value={mobile} onChangeText={setMobile} style={styles.input} />
//                             </View>

//                             <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
//                                 <Text style={styles.submitText}>✅ Register Student</Text>
//                             </TouchableOpacity>
//                         </ScrollView>
//                     </View>
//                 </View>
//             </Modal>

//             <Modal visible={detailModal} animationType="slide" transparent={true}>
//                 <View style={styles.modalContainer}>
//                     <View style={styles.modalContent}>
//                         <View style={styles.modalHeader}>
//                             <View>
//                                 <Text style={styles.modalTitle}>👨‍🎓 Student Profile</Text>
//                                 <Text style={{ color: '#666', marginTop: 4 }}>{selectedStudent?.name}</Text>
//                             </View>
//                             <TouchableOpacity onPress={() => setDetailModal(false)}>
//                                 <Text style={styles.closeText}>✖</Text>
//                             </TouchableOpacity>
//                         </View>

//                         <ScrollView showsVerticalScrollIndicator={false}>
//                             <View style={styles.card}>
//                                 <Text style={styles.label}>👤 First Name</Text>
//                                 <TextInput placeholder="Enter first name" value={firstName} onChangeText={setFirstName} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>👤 Last Name</Text>
//                                 <TextInput placeholder="Enter last name" value={lastName} onChangeText={setLastName} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🚻 Gender</Text>
//                                 <View style={styles.pickerContainer}>
//                                     <Picker selectedValue={gender} onValueChange={setGender}>
//                                         <Picker.Item label="Select Gender" value="" />
//                                         <Picker.Item label="Male" value="male" />
//                                         <Picker.Item label="Female" value="female" />
//                                         <Picker.Item label="Other" value="other" />
//                                     </Picker>
//                                 </View>
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🎂 Date of Birth</Text>
//                                 <TextInput placeholder="DD/MM/YYYY" value={dob} onChangeText={setDob} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🩸 Blood Group</Text>
//                                 <TextInput placeholder="Enter blood group" value={bloodGroup} onChangeText={setBloodGroup} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🪪 Aadhaar Number</Text>
//                                 <TextInput placeholder="Enter Aadhaar number" keyboardType="numeric" maxLength={12} value={aadhaarNumber} onChangeText={setAadhaarNumber} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🛕 Religion</Text>
//                                 <TextInput placeholder="Enter religion" value={religion} onChangeText={setReligion} style={styles.input} />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>📚 Category</Text>
//                                 <View style={styles.pickerContainer}>
//                                     <Picker selectedValue={category} onValueChange={setCategory}>
//                                         <Picker.Item label="Select Category" value="" />
//                                         <Picker.Item label="GEN" value="GEN" />
//                                         <Picker.Item label="OBC" value="OBC" />
//                                         <Picker.Item label="SC" value="SC" />
//                                         <Picker.Item label="ST" value="ST" />
//                                         <Picker.Item label="EWS" value="EWS" />
//                                         <Picker.Item label="OTHER" value="OTHER" />
//                                     </Picker>
//                                 </View>
//                             </View>

//                             <TouchableOpacity style={styles.submitBtn} onPress={saveStudentProfile}>
//                                 <Text style={styles.submitText}>💾 Save Student Profile</Text>
//                             </TouchableOpacity>
//                         </ScrollView>
//                     </View>
//                 </View>
//             </Modal>

//             <Modal visible={addressModal} animationType="slide" transparent={true}>
//                 <View style={styles.modalContainer}>
//                     <View style={styles.modalContent}>
//                         <View style={styles.modalHeader}>
//                             <View>
//                                 <Text style={styles.modalTitle}>📍 Add Address</Text>
//                                 <Text style={{ color: '#666', marginTop: 4 }}>{selectedStudent?.name}</Text>
//                             </View>
//                             <TouchableOpacity onPress={() => { setAddressModal(false); resetAddressForm(); }}>
//                                 <Text style={styles.closeText}>✖</Text>
//                             </TouchableOpacity>
//                         </View>

//                         <ScrollView showsVerticalScrollIndicator={false}>
//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🏠 Address Line 1 *</Text>
//                                 <TextInput
//                                     placeholder="House No, Street"
//                                     value={currentAddressLine1}
//                                     onChangeText={setCurrentAddressLine1}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🏠 Address Line 2</Text>
//                                 <TextInput
//                                     placeholder="Near Temple, Landmark"
//                                     value={currentAddressLine2}
//                                     onChangeText={setCurrentAddressLine2}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🏙️ City *</Text>
//                                 <TextInput
//                                     placeholder="Enter city"
//                                     value={currentCity}
//                                     onChangeText={setCurrentCity}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🌍 State *</Text>
//                                 <TextInput
//                                     placeholder="Enter state"
//                                     value={currentState}
//                                     onChangeText={setCurrentState}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>🌐 Country</Text>
//                                 <TextInput
//                                     placeholder="Enter country"
//                                     value={currentCountry}
//                                     onChangeText={setCurrentCountry}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.card}>
//                                 <Text style={styles.label}>📮 Pincode *</Text>
//                                 <TextInput
//                                     placeholder="Enter pincode"
//                                     keyboardType="numeric"
//                                     maxLength={6}
//                                     value={currentPincode}
//                                     onChangeText={setCurrentPincode}
//                                     style={styles.input}
//                                 />
//                             </View>

//                             <View style={styles.switchCard}>
//                                 <Text style={styles.switchLabel}>Same as Permanent Address</Text>
//                                 <Switch
//                                     value={sameAsCurrentAddress}
//                                     onValueChange={setSameAsCurrentAddress}
//                                     trackColor={{ false: '#ccc', true: '#4F46E5' }}
//                                 />
//                             </View>

//                             <TouchableOpacity
//                                 style={styles.submitBtn}
//                                 onPress={saveStudentAddress}
//                             >
//                                 <Text style={styles.submitText}>💾 Save Address</Text>
//                             </TouchableOpacity>
//                         </ScrollView>
//                     </View>
//                 </View>
//             </Modal>

//             <Modal
//                 visible={modalVisiblle}
//                 animationType="slide"
//                 transparent={true}
//                 onRequestClose={() => setModalVisiblle(false)}
//             >
//                 <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center", paddingHorizontal: 15 }}>
//                     <View style={{ width: "100%", maxHeight: "85%", backgroundColor: "#fff", borderRadius: 20, overflow: "hidden" }}>
//                         <View style={{ padding: 18, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", backgroundColor: "#2563EB" }}>
//                             <Text style={{ fontSize: 20, fontWeight: "700", color: "#fff", textAlign: "center" }}>Student Details</Text>
//                         </View>

//                         <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 18, paddingBottom: 30 }}>
//                             <View style={{ marginBottom: 15 }}>
//                                 <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 4, fontWeight: "600" }}>Name</Text>
//                                 <Text style={{ fontSize: 16, color: "#111827", fontWeight: "500" }}>
//                                     {selectedStudentt?.studentProfile?.first_name} {selectedStudentt?.studentProfile?.last_name}
//                                 </Text>
//                             </View>
//                         </ScrollView>

//                         <View style={{ padding: 15, borderTopWidth: 1, borderTopColor: "#E5E7EB" }}>
//                             <TouchableOpacity onPress={() => setModalVisiblle(false)} style={{ backgroundColor: "#2563EB", paddingVertical: 14, borderRadius: 12, alignItems: "center" }}>
//                                 <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Close</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: '#F5F7FB' },
//     header: {
//         backgroundColor: '#4F46E5',
//         paddingTop: 12,
//         paddingBottom: 22,
//         paddingHorizontal: 18,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         borderBottomLeftRadius: 28,
//         borderBottomRightRadius: 28,
//         elevation: 6
//     },
//     backBtn: {
//         width: 42, height: 42, borderRadius: 21,
//         backgroundColor: 'rgba(255,255,255,0.18)',
//         alignItems: 'center', justifyContent: 'center'
//     },
//     backEmoji: { color: '#fff', fontSize: 24, fontWeight: '700' },
//     headerContent: { alignItems: 'center', flex: 1 },
//     headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
//     headerSubtitle: { color: 'rgba(255,255,255,0.82)', fontSize: 12, marginTop: 5, textAlign: 'center' },

//     modalContainer: {
//         flex: 1,
//         backgroundColor: 'rgba(0,0,0,0.45)',
//         justifyContent: 'flex-end'
//     },
//     modalContent: {
//         backgroundColor: '#F5F7FB',
//         borderTopLeftRadius: 28,
//         borderTopRightRadius: 28,
//         padding: 18,
//         maxHeight: '90%'
//     },
//     modalHeader: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 16
//     },
//     modalTitle: { fontSize: 20, fontWeight: '800', color: '#111' },
//     closeText: { fontSize: 22, color: '#666' },
//     card: {
//         backgroundColor: '#fff',
//         borderRadius: 18,
//         padding: 16,
//         marginBottom: 18,
//         elevation: 4
//     },
//     label: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 12 },
//     pickerContainer: {
//         borderWidth: 1,
//         borderColor: '#E2E8F0',
//         borderRadius: 14,
//         overflow: 'hidden',
//         backgroundColor: '#F8FAFC'
//     },
//     input: {
//         borderWidth: 1,
//         borderColor: '#E2E8F0',
//         borderRadius: 14,
//         paddingHorizontal: 16,
//         height: 55,
//         fontSize: 15,
//         color: '#111',
//         backgroundColor: '#F8FAFC'
//     },
//     switchCard: {
//         backgroundColor: '#fff',
//         borderRadius: 18,
//         padding: 16,
//         marginBottom: 18,
//         elevation: 4,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'space-between'
//     },
//     switchLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
//     submitBtn: {
//         backgroundColor: '#4F46E5',
//         height: 58,
//         borderRadius: 18,
//         alignItems: 'center',
//         justifyContent: 'center',
//         marginTop: 10,
//         marginBottom: 25,
//         elevation: 5
//     },
//     submitText: { color: '#fff', fontSize: 17, fontWeight: '700' }
// });

import React, { useCallback, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Alert,
    StatusBar,
    Modal,
    Switch,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import {
    useFocusEffect,
    useNavigation
} from '@react-navigation/native';
import {
    getClass,
    getStudentDetails,
    getStudentList,
    postParentDetails,
    postStudentAddress,
    postStudentMoreDetails,
    postStudentRegistration
} from '../../controller/CommonController';

export default function StudentRegistrationScreen() {
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [classes, setClasses] = useState([]);
    const [selectedClass, setSelectedClass] = useState('');
    const [studentName, setStudentName] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [mobile, setMobile] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [studentData, setStudentData] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [detailModal, setDetailModal] = useState(false);
    const [addressModal, setAddressModal] = useState(false);
    const [guardianModal, setGuardianModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [selectedStudentt, setSelectedStudentt] = useState(null);
    const [modalVisiblle, setModalVisiblle] = useState(false);


    // Profile States
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGender] = useState('');
    const [dob, setDob] = useState('');
    const [bloodGroup, setBloodGroup] = useState('');
    const [aadhaarNumber, setAadhaarNumber] = useState('');
    const [religion, setReligion] = useState('');
    const [category, setCategory] = useState('');

    // Address States
    const [currentAddressLine1, setCurrentAddressLine1] = useState('');
    const [currentAddressLine2, setCurrentAddressLine2] = useState('');
    const [currentCity, setCurrentCity] = useState('');
    const [currentState, setCurrentState] = useState('');
    const [currentCountry, setCurrentCountry] = useState('India');
    const [currentPincode, setCurrentPincode] = useState('');
    const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(false);

    // Guardian / Parent States (New)
    const [father_name, setFather_name] = useState('');
    const [father_mobile, setFather_mobile] = useState('');
    const [father_email, setFather_email] = useState('');
    const [father_occupation, setFather_occupation] = useState('');

    const [mother_name, setMother_name] = useState('');
    const [mother_mobile, setMother_mobile] = useState('');
    const [mother_email, setMother_email] = useState('');
    const [mother_occupation, setMother_occupation] = useState('');

    const [guardian_name, setGuardian_name] = useState('');
    const [guardian_relation, setGuardian_relation] = useState('');
    const [guardian_mobile, setGuardian_mobile] = useState('');

    const [annual_income, setAnnual_income] = useState('');
    const [is_local_guardian, setIs_local_guardian] = useState(false);

    // Fetch Functions
    const fetchStudentList = async () => {
        setLoading(true);
        try {
            const response = await getStudentList();
            if (response?.status == '200') {
                setStudentData(response?.data);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load students');
        } finally {
            setLoading(false);
        }
    };

    const fetchStudentDetails = async (id) => {
        setLoading(true);
        try {
            const response = await getStudentDetails(id);
            console.log('Student Details Response:', response);
            if (response?.status == '200') {
                setSelectedStudentt(response.data);
                setModalVisiblle(true);
            }
        } catch (error) {
            console.log("Error fetching student details:", error);
        } finally {
            setLoading(false);
        }
    };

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
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load classes');
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchClasses();
            fetchStudentList();
        }, [])
    );

    // Registration
    const handleSubmit = async () => {
        if (!selectedClass || !studentName) {
            return Alert.alert('Validation', 'Please fill required fields');
        }

        const payload = {
            name: studentName,
            father_name: fatherName,
            mobile: mobile,
            class_id: selectedClass
        };

        try {
            const response = await postStudentRegistration(payload);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('🎉 Success', 'Student registered successfully');
                fetchStudentList();
                resetRegistrationForm();
                setModalVisible(false);
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong');
        }
    };

    const resetRegistrationForm = () => {
        setSelectedClass('');
        setStudentName('');
        setFatherName('');
        setMobile('');
    };

    // Save Profile
    const saveStudentProfile = async () => {
        const payload = {
            user: selectedStudent?._id,
            first_name: firstName,
            last_name: lastName,
            gender, dob, blood_group: bloodGroup,
            aadhaar_number: aadhaarNumber,
            religion, category
        };
        try {
            const response = await postStudentMoreDetails(payload);
            console.log('postStudentMoreDetails response:', response);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('✅ Success', `Profile updated for ${selectedStudent?.name}`);
                setDetailModal(false);
                resetProfileForm();
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong');
        }
    };

    const resetProfileForm = () => {
        setFirstName(''); setLastName(''); setGender(''); setDob('');
        setBloodGroup(''); setAadhaarNumber(''); setReligion(''); setCategory('');
    };

    // Save Address
    const saveStudentAddress = async () => {
        if (!currentAddressLine1 || !currentCity || !currentState || !currentPincode) {
            return Alert.alert('Validation', 'Please fill all required address fields');
        }

        const payload = {
            user: selectedStudent?._id,
            current_address_line_1: currentAddressLine1,
            current_address_line_2: currentAddressLine2,
            current_city: currentCity,
            current_state: currentState,
            current_country: currentCountry,
            current_pincode: currentPincode,
            same_as_current_address: sameAsCurrentAddress,
        };

        try {
            const response = await postStudentAddress(payload);
            console.log('postStudentAddress response:', response);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('✅ Success', `Address saved for ${selectedStudent?.name}`);
                setAddressModal(false);
                resetAddressForm();
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong');
        }
    };

    const resetAddressForm = () => {
        setCurrentAddressLine1(''); setCurrentAddressLine2('');
        setCurrentCity(''); setCurrentState(''); setCurrentCountry('India');
        setCurrentPincode(''); setSameAsCurrentAddress(false);
    };

    // New: Save Guardian Details
    const saveGuardianDetails = async () => {
        if (!father_name && !mother_name) {
            return Alert.alert('Validation', 'Please enter at least Father or Mother details');
        }

        const payload = {
            user: selectedStudent?._id,
            father_name,
            father_mobile,
            father_email,
            father_occupation,
            mother_name,
            mother_mobile,
            mother_email,
            mother_occupation,
            guardian_name,
            guardian_relation,
            guardian_mobile,
            annual_income: annual_income ? Number(annual_income) : 0,
            is_local_guardian,
        };

        try {
            const response = await postParentDetails(payload);
            console.log('postParentDetails:', payload);
            if (response?.status === 200 || response?.status === 201) {
                Alert.alert('✅ Success', `Guardian details saved for ${selectedStudent?.name}`);
                setGuardianModal(false);
                resetGuardianForm();
            }
        } catch (error) {
            Alert.alert('Error', 'Something went wrong');
        }
    };

    const resetGuardianForm = () => {
        setFather_name(''); setFather_mobile(''); setFather_email(''); setFather_occupation('');
        setMother_name(''); setMother_mobile(''); setMother_email(''); setMother_occupation('');
        setGuardian_name(''); setGuardian_relation(''); setGuardian_mobile('');
        setAnnual_income(''); setIs_local_guardian(false);
    };

    const renderStudents = () => {
        const filteredStudents = studentData.filter((item) => {
            const search = searchText.toLowerCase();
            return (
                item?.name?.toLowerCase().includes(search) ||
                item?.email?.toLowerCase().includes(search) ||
                item?.mobile?.includes(search) ||
                item?.user_code?.toLowerCase().includes(search)
            );
        });

        return (
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120, paddingTop: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginBottom: 18, borderRadius: 16, paddingHorizontal: 14, height: 56, elevation: 3, borderWidth: 1, borderColor: '#EEF2FF' }}>
                    <Text style={{ fontSize: 18, marginRight: 10 }}>🔍</Text>
                    <TextInput placeholder="Search student..." value={searchText} onChangeText={setSearchText} style={{ flex: 1, fontSize: 15, color: '#111' }} />
                </View>

                <Text style={{ fontSize: 15, fontWeight: '700', color: '#4F46E5', marginBottom: 14 }}>
                    👨‍🎓 Total Students: {filteredStudents.length}
                </Text>

                {filteredStudents.map((item, index) => (
                    <TouchableOpacity key={item?._id} onPress={() => fetchStudentDetails(item?._id)} style={{ backgroundColor: '#fff', borderRadius: 20, padding: 16, marginBottom: 16, elevation: 4, borderWidth: 1, borderColor: '#EEF2FF' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: '#4F46E5', justifyContent: 'center', alignItems: 'center', marginRight: 12 }}>
                                <Text style={{ color: '#fff', fontWeight: '800' }}>{index + 1}</Text>
                            </View>
                            <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 }}>
                                <Text style={{ fontSize: 24 }}>👨‍🎓</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={{ fontSize: 17, fontWeight: '800', color: '#111827' }}>{item?.name}</Text>
                                <Text style={{ fontSize: 13, color: '#6B7280', marginTop: 3 }}>🆔 {item?.user_code}</Text>
                            </View>
                        </View>

                        <View style={{ marginTop: 14 }}>
                            <Text style={{ fontSize: 14, color: '#374151' }}>📧 {item?.email}</Text>
                            <Text style={{ fontSize: 14, color: '#374151' }}>📱 {item?.mobile}</Text>
                        </View>

                        <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
                            <TouchableOpacity onPress={() => {
                                setSelectedStudent(item);
                                setDetailModal(true);
                            }} style={{ flex: 1, backgroundColor: '#EEF2FF', paddingVertical: 12, borderRadius: 14, alignItems: 'center' }}>
                                <Text style={{ color: '#4F46E5', fontWeight: '700' }}>+ Profile</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => { setSelectedStudent(item); setAddressModal(true); }} style={{ flex: 1, backgroundColor: '#E0F2FE', paddingVertical: 12, borderRadius: 14, alignItems: 'center' }}>
                                <Text style={{ color: '#0369A1', fontWeight: '700' }}>📍 Address</Text>
                            </TouchableOpacity>

                            {/* New Guardian Button */}
                            <TouchableOpacity onPress={() => { setSelectedStudent(item); setGuardianModal(true); }} style={{ flex: 1, backgroundColor: '#F3E8FF', paddingVertical: 12, borderRadius: 14, alignItems: 'center' }}>
                                <Text style={{ color: '#7C3AED', fontWeight: '700' }}>👨‍👩‍👧 Guardian</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        );
    };


    const DetailRow = ({ label, value, isStatus = false }) => (
        <View style={{ marginBottom: 14 }}>
            <Text style={{ fontSize: 13, color: "#6B7280", marginBottom: 3, fontWeight: "600" }}>
                {label}
            </Text>
            <Text style={{
                fontSize: 16,
                color: "#111827",
                fontWeight: value ? "500" : "400",
                color: !value ? "#9CA3AF" : isStatus && value === "pending" ? "orange" : "#111827"
            }}>
                {value || "Not Provided"}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#4F46E5" barStyle="light-content" />

            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.backEmoji}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>🎓 Student Registration</Text>
                    <Text style={styles.headerSubtitle}>Manage student records easily</Text>
                </View>
                <View style={{ width: 42 }} />
            </View>

            {renderStudents()}
            {/* ==================== NEW GUARDIAN MODAL ==================== */}
            <Modal visible={guardianModal} animationType="slide" transparent={true}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>👨‍👩‍👧 Guardian Details</Text>
                                <Text style={{ color: '#666', marginTop: 4 }}>{selectedStudent?.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => { setGuardianModal(false); resetGuardianForm(); }}>
                                <Text style={styles.closeText}>✖</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Father Details */}
                            <View style={styles.card}>
                                <Text style={styles.label}>👨 Father Name</Text>
                                <TextInput placeholder="Father's full name" value={father_name} onChangeText={setFather_name} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>📱 Father Mobile</Text>
                                <TextInput placeholder="Father mobile number" keyboardType="phone-pad" maxLength={10} value={father_mobile} onChangeText={setFather_mobile} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>✉️ Father Email</Text>
                                <TextInput placeholder="father@example.com" keyboardType="email-address" value={father_email} onChangeText={setFather_email} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>💼 Father Occupation</Text>
                                <TextInput placeholder="Business / Service / etc" value={father_occupation} onChangeText={setFather_occupation} style={styles.input} />
                            </View>

                            {/* Mother Details */}
                            <View style={styles.card}>
                                <Text style={styles.label}>👩 Mother Name</Text>
                                <TextInput placeholder="Mother's full name" value={mother_name} onChangeText={setMother_name} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>📱 Mother Mobile</Text>
                                <TextInput placeholder="Mother mobile number" keyboardType="phone-pad" maxLength={10} value={mother_mobile} onChangeText={setMother_mobile} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>✉️ Mother Email</Text>
                                <TextInput placeholder="mother@example.com" keyboardType="email-address" value={mother_email} onChangeText={setMother_email} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>💼 Mother Occupation</Text>
                                <TextInput placeholder="Teacher / Homemaker / etc" value={mother_occupation} onChangeText={setMother_occupation} style={styles.input} />
                            </View>

                            {/* Local Guardian */}
                            <View style={styles.card}>
                                <Text style={styles.label}>🛡️ Local Guardian Name</Text>
                                <TextInput placeholder="Guardian name (if any)" value={guardian_name} onChangeText={setGuardian_name} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>Relation</Text>
                                <TextInput placeholder="Uncle / Aunt / Brother etc" value={guardian_relation} onChangeText={setGuardian_relation} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>Guardian Mobile</Text>
                                <TextInput placeholder="Guardian mobile" keyboardType="phone-pad" maxLength={10} value={guardian_mobile} onChangeText={setGuardian_mobile} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>Annual Income (₹)</Text>
                                <TextInput placeholder="Family annual income" keyboardType="numeric" value={annual_income} onChangeText={setAnnual_income} style={styles.input} />
                            </View>

                            <View style={styles.switchCard}>
                                <Text style={styles.switchLabel}>Is Local Guardian?</Text>
                                <Switch value={is_local_guardian} onValueChange={setIs_local_guardian} trackColor={{ false: '#ccc', true: '#4F46E5' }} />
                            </View>

                            <TouchableOpacity style={styles.submitBtn} onPress={saveGuardianDetails}>
                                <Text style={styles.submitText}>💾 Save Guardian Details</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>


            <Modal
                visible={modalVisiblle}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisiblle(false)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    justifyContent: "center",
                    alignItems: "center",
                    paddingHorizontal: 15,
                }}>
                    <View style={{
                        width: "100%",
                        maxHeight: "90%",
                        backgroundColor: "#fff",
                        borderRadius: 20,
                        overflow: "hidden",
                    }}>
                        {/* Header */}
                        <View style={{
                            padding: 18,
                            borderBottomWidth: 1,
                            borderBottomColor: "#E5E7EB",
                            backgroundColor: "#2563EB",
                        }}>
                            <Text style={{
                                fontSize: 20,
                                fontWeight: "700",
                                color: "#fff",
                                textAlign: "center",
                            }}>
                                Student Full Details
                            </Text>
                        </View>

                        {/* Content */}
                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 18, paddingBottom: 30 }}>

                            {/* ==================== STUDENT PROFILE ==================== */}
                            <Text style={{ fontSize: 18, fontWeight: '700', color: '#1E40AF', marginBottom: 12 }}>
                                👤 Student Profile
                            </Text>

                            <DetailRow label="Full Name" value={`${selectedStudentt?.studentProfile?.first_name || ''} ${selectedStudentt?.studentProfile?.last_name || ''}`} />
                            <DetailRow label="Gender" value={selectedStudentt?.studentProfile?.gender} />
                            <DetailRow label="Date of Birth" value={selectedStudentt?.studentProfile?.dob?.split("T")[0]} />
                            <DetailRow label="Blood Group" value={selectedStudentt?.studentProfile?.blood_group} />
                            <DetailRow label="Aadhaar Number" value={selectedStudentt?.studentProfile?.aadhaar_number} />
                            <DetailRow label="Category" value={selectedStudentt?.studentProfile?.category} />
                            <DetailRow label="Religion" value={selectedStudentt?.studentProfile?.religion} />
                            <DetailRow label="Nationality" value={selectedStudentt?.studentProfile?.nationality} />
                            <DetailRow label="Admission Status" value={selectedStudentt?.studentProfile?.admission_status} isStatus={true} />

                            {/* ==================== ADDRESS ==================== */}
                            {selectedStudentt?.studentAddress && (
                                <>
                                    <Text style={{ fontSize: 18, fontWeight: '700', color: '#1E40AF', marginTop: 25, marginBottom: 12 }}>
                                        📍 Address Information
                                    </Text>

                                    <Text style={{ fontSize: 15, fontWeight: '600', color: '#374151', marginBottom: 8 }}>Current Address</Text>
                                    <DetailRow label="Address Line 1" value={selectedStudentt.studentAddress.current_address_line_1} />
                                    <DetailRow label="Address Line 2" value={selectedStudentt.studentAddress.current_address_line_2} />
                                    <DetailRow label="City" value={selectedStudentt.studentAddress.current_city} />
                                    <DetailRow label="State" value={selectedStudentt.studentAddress.current_state} />
                                    <DetailRow label="Country" value={selectedStudentt.studentAddress.current_country} />
                                    <DetailRow label="Pincode" value={selectedStudentt.studentAddress.current_pincode} />

                                    {!selectedStudentt.studentAddress.same_as_current_address && (
                                        <>
                                            <Text style={{ fontSize: 15, fontWeight: '600', color: '#374151', marginTop: 15, marginBottom: 8 }}>Permanent Address</Text>
                                            <DetailRow label="Address Line 1" value={selectedStudentt.studentAddress.permanent_address_line_1} />
                                            <DetailRow label="Address Line 2" value={selectedStudentt.studentAddress.permanent_address_line_2} />
                                            <DetailRow label="City" value={selectedStudentt.studentAddress.permanent_city} />
                                            <DetailRow label="State" value={selectedStudentt.studentAddress.permanent_state} />
                                            <DetailRow label="Pincode" value={selectedStudentt.studentAddress.permanent_pincode} />
                                        </>
                                    )}
                                </>
                            )}

                            {/* ==================== GUARDIAN DETAILS ==================== */}
                            {selectedStudentt?.studentGuardian && (
                                <>
                                    <Text style={{ fontSize: 18, fontWeight: '700', color: '#1E40AF', marginTop: 25, marginBottom: 12 }}>
                                        👨‍👩‍👧 Guardian Details
                                    </Text>

                                    {/* Father */}
                                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 8 }}>Father Information</Text>
                                    <DetailRow label="Name" value={selectedStudentt.studentGuardian.father_name} />
                                    <DetailRow label="Mobile" value={selectedStudentt.studentGuardian.father_mobile} />
                                    <DetailRow label="Email" value={selectedStudentt.studentGuardian.father_email} />
                                    <DetailRow label="Occupation" value={selectedStudentt.studentGuardian.father_occupation} />

                                    {/* Mother */}
                                    <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginTop: 18, marginBottom: 8 }}>Mother Information</Text>
                                    <DetailRow label="Name" value={selectedStudentt.studentGuardian.mother_name} />
                                    <DetailRow label="Mobile" value={selectedStudentt.studentGuardian.mother_mobile} />
                                    <DetailRow label="Email" value={selectedStudentt.studentGuardian.mother_email} />
                                    <DetailRow label="Occupation" value={selectedStudentt.studentGuardian.mother_occupation} />

                                    {/* Local Guardian */}
                                    {selectedStudentt.studentGuardian.guardian_name && (
                                        <>
                                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#1F2937', marginTop: 18, marginBottom: 8 }}>Local Guardian</Text>
                                            <DetailRow label="Name" value={selectedStudentt.studentGuardian.guardian_name} />
                                            <DetailRow label="Relation" value={selectedStudentt.studentGuardian.guardian_relation} />
                                            <DetailRow label="Mobile" value={selectedStudentt.studentGuardian.guardian_mobile} />
                                        </>
                                    )}

                                    <DetailRow label="Annual Income" value={`₹ ${selectedStudentt.studentGuardian.annual_income}`} />
                                    <DetailRow label="Local Guardian" value={selectedStudentt.studentGuardian.is_local_guardian ? "Yes" : "No"} />
                                </>
                            )}

                        </ScrollView>

                        {/* Footer */}
                        <View style={{
                            padding: 15,
                            borderTopWidth: 1,
                            borderTopColor: "#E5E7EB",
                        }}>
                            <TouchableOpacity
                                onPress={() => setModalVisiblle(false)}
                                style={{
                                    backgroundColor: "#2563EB",
                                    paddingVertical: 14,
                                    borderRadius: 12,
                                    alignItems: "center",
                                }}
                            >
                                <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <Modal visible={detailModal} animationType="slide" transparent={true}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>👨‍🎓 Student Profile</Text>
                                <Text style={{ color: '#666', marginTop: 4 }}>{selectedStudent?.name}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setDetailModal(false)}>
                                <Text style={styles.closeText}>✖</Text>
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.card}>
                                <Text style={styles.label}>👤 First Name</Text>
                                <TextInput placeholder="Enter first name" value={firstName} onChangeText={setFirstName} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>👤 Last Name</Text>
                                <TextInput placeholder="Enter last name" value={lastName} onChangeText={setLastName} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🚻 Gender</Text>
                                <View style={styles.pickerContainer}>
                                    <Picker selectedValue={gender} onValueChange={setGender}>
                                        <Picker.Item label="Select Gender" value="" />
                                        <Picker.Item label="Male" value="male" />
                                        <Picker.Item label="Female" value="female" />
                                        <Picker.Item label="Other" value="other" />
                                    </Picker>
                                </View>
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🎂 Date of Birth</Text>
                                <TextInput placeholder="DD/MM/YYYY" value={dob} onChangeText={setDob} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🩸 Blood Group</Text>
                                <TextInput placeholder="Enter blood group" value={bloodGroup} onChangeText={setBloodGroup} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🪪 Aadhaar Number</Text>
                                <TextInput placeholder="Enter Aadhaar number" keyboardType="numeric" maxLength={12} value={aadhaarNumber} onChangeText={setAadhaarNumber} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🛕 Religion</Text>
                                <TextInput placeholder="Enter religion" value={religion} onChangeText={setReligion} style={styles.input} />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>📚 Category</Text>
                                <View style={styles.pickerContainer}>
                                    <Picker selectedValue={category} onValueChange={setCategory}>
                                        <Picker.Item label="Select Category" value="" />
                                        <Picker.Item label="GEN" value="GEN" />
                                        <Picker.Item label="OBC" value="OBC" />
                                        <Picker.Item label="SC" value="SC" />
                                        <Picker.Item label="ST" value="ST" />
                                        <Picker.Item label="EWS" value="EWS" />
                                        <Picker.Item label="OTHER" value="OTHER" />
                                    </Picker>
                                </View>
                            </View>

                            <TouchableOpacity style={styles.submitBtn} onPress={saveStudentProfile}>
                                <Text style={styles.submitText}>💾 Save Student Profile</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>

                   <Modal visible={addressModal} animationType="slide" transparent={true}>
               <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                           <View>
                               <Text style={styles.modalTitle}>📍 Add Address</Text>
                               <Text style={{ color: '#666', marginTop: 4 }}>{selectedStudent?.name}</Text>
                           </View>
                           <TouchableOpacity onPress={() => { setAddressModal(false); resetAddressForm(); }}>
                              <Text style={styles.closeText}>✖</Text>
                           </TouchableOpacity>
                      </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.card}>
                                <Text style={styles.label}>🏠 Address Line 1 *</Text>
                               <TextInput
                                   placeholder="House No, Street"
                                 value={currentAddressLine1}
                                   onChangeText={setCurrentAddressLine1}
                                    style={styles.input}
                               />
                          </View>

                            <View style={styles.card}>
                             <Text style={styles.label}>🏠 Address Line 2</Text>
                                <TextInput
                                  placeholder="Near Temple, Landmark"                                    
                                  value={currentAddressLine2}
                                  onChangeText={setCurrentAddressLine2}
                                  style={styles.input}
                                />
                           </View>

                            <View style={styles.card}>
                               <Text style={styles.label}>🏙️ City *</Text>
                              <TextInput
                                   placeholder="Enter city"
                                   value={currentCity}
                                    onChangeText={setCurrentCity}
                                    style={styles.input}
                               />
                           </View>

                            <View style={styles.card}>
                               <Text style={styles.label}>🌍 State *</Text>
                                <TextInput
                                    placeholder="Enter state"
                                   value={currentState}
                                    onChangeText={setCurrentState}
                                    style={styles.input}
                                />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>🌐 Country</Text>
                               <TextInput
                                   placeholder="Enter country"
                                   value={currentCountry}
                                   onChangeText={setCurrentCountry}
                                  style={styles.input}
                             />
                            </View>

                            <View style={styles.card}>
                                <Text style={styles.label}>📮 Pincode *</Text>
                                <TextInput
                                    placeholder="Enter pincode"
                                    keyboardType="numeric"
                                    maxLength={6}
                                    value={currentPincode}
                                    onChangeText={setCurrentPincode}
                                    style={styles.input}
                                />
                            </View>

                            <View style={styles.switchCard}>
                                <Text style={styles.switchLabel}>Same as Permanent Address</Text>
                                <Switch
                                    value={sameAsCurrentAddress}
                                    onValueChange={setSameAsCurrentAddress}
                                    trackColor={{ false: '#ccc', true: '#4F46E5' }}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.submitBtn}
                                onPress={saveStudentAddress}>
                                <Text style={styles.submitText}>💾 Save Address</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F7FB' },
    header: { backgroundColor: '#4F46E5', paddingTop: 12, paddingBottom: 22, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomLeftRadius: 28, borderBottomRightRadius: 28, elevation: 6 },
    backBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
    backEmoji: { color: '#fff', fontSize: 24, fontWeight: '700',top:-3 },
    headerContent: { alignItems: 'center', flex: 1 },
    headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
    headerSubtitle: { color: 'rgba(255,255,255,0.82)', fontSize: 12, marginTop: 5 },
    modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: '#F5F7FB', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18, maxHeight: '90%' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    modalTitle: { fontSize: 20, fontWeight: '800', color: '#111' },
    closeText: { fontSize: 22, color: '#666' },
    card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 18, elevation: 4 },
    label: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 12 },
    input: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 14, paddingHorizontal: 16, height: 55, fontSize: 15, color: '#111', backgroundColor: '#F8FAFC' },
    switchCard: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 18, elevation: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    switchLabel: { fontSize: 15, fontWeight: '700', color: '#111827' },
    submitBtn: { backgroundColor: '#4F46E5', height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginTop: 10, marginBottom: 25, elevation: 5 },
    submitText: { color: '#fff', fontSize: 17, fontWeight: '700' }
});