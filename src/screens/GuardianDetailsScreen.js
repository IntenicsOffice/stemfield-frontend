import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    ScrollView,
    TextInput,
    StyleSheet,
    StatusBar,
    Switch,
    Alert
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { getClass, getStudentList, postParentDetails } from '../../controller/CommonController';
import { useNavigation, useFocusEffect } from '@react-navigation/native';


export default function GuardianDetailsScreen() {
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedClass, setSelectedClass] = useState('');
    const [selectedStudent, setSelectedStudent] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [fatherMobile, setFatherMobile] = useState('');
    const [fatherEmail, setFatherEmail] = useState('');
    const [fatherOccupation, setFatherOccupation] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherMobile, setMotherMobile] = useState('');
    const [motherEmail, setMotherEmail] = useState('');
    const [motherOccupation, setMotherOccupation] = useState('');
    const [guardianName, setGuardianName] = useState('');
    const [guardianRelation, setGuardianRelation] = useState('');
    const [guardianMobile, setGuardianMobile] = useState('');
    const [annualIncome, setAnnualIncome] = useState('');
    const [isLocalGuardian, setIsLocalGuardian] = useState(false);
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [studentData, setStudentData] = useState([]);
    const [students, setStudents] = useState([]);




    // const classes = [
    //     { label: 'Select Class', value: '' },
    //     { label: 'Class 1', value: '1' },
    //     { label: 'Class 2', value: '2' },
    // ];

    // const students = [
    //     { label: 'Select Student', value: '' },
    //     { label: 'Rahul Sharma', value: '1' },
    //     { label: 'Aman Verma', value: '2' },
    // ];

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const response = await getClass();
            console.log('Class Response:', response);
            if (response?.status == '200') {
                const formattedClasses = [
                    { label: 'Select Class', value: '' },
                    ...response?.data.map((item) => ({
                        label: item.name,
                        value: item._id
                    }))
                ];

                setClasses(formattedClasses);
            } else {
                throw new Error(response?.message || 'Failed to fetch lessons');
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load study materials');
        } finally {
            setLoading(false);
        }
    };

    const fetchStudentList = async () => {
        setLoading(true);
        try {
            const response = await getStudentList();
            console.log('fetchStudentList in --->>>>>>', response)
            if (response?.status == '200') {
                const formattedStudents = [
                    { label: 'Select Student', value: '' },
                    ...response?.data.map((item) => ({
                        label: item.name,
                        value: item._id
                    }))
                ];
                setStudents(formattedStudents);
            } else {
                throw new Error(response?.message);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load students');
        } finally {
            setLoading(false);
        }
    };


    useFocusEffect(
        React.useCallback(() => {
            fetchClasses();
            fetchStudentList();
        }, [])
    );


    const resetForm = () => {
        // dropdowns
        setSelectedClass('');
        setSelectedStudent('');

        // father
        setFatherName('');
        setFatherMobile('');
        setFatherEmail('');
        setFatherOccupation('');

        // mother
        setMotherName('');
        setMotherMobile('');
        setMotherEmail('');
        setMotherOccupation('');

        // guardian
        setGuardianName('');
        setGuardianRelation('');
        setGuardianMobile('');

        // other
        setAnnualIncome('');
        setIsLocalGuardian(false);
    };



    const handleSubmit = async () => {

        if (!selectedClass) {
            Alert.alert('Error', 'Please select class');
            return;
        }

        if (!selectedStudent) {
            Alert.alert('Error', 'Please select student');
            return;
        }

        const payload = {
            user: selectedStudent,
            father_name: fatherName,
            father_mobile: fatherMobile,
            father_email: fatherEmail,
            father_occupation: fatherOccupation,

            mother_name: motherName,
            mother_mobile: motherMobile,
            mother_email: motherEmail,
            mother_occupation: motherOccupation,

            guardian_name: guardianName,
            guardian_relation: guardianRelation,
            guardian_mobile: guardianMobile,

            annual_income: annualIncome,
            is_local_guardian: isLocalGuardian
        };
        try {
            const response = await postParentDetails(payload);
            console.log('postParentDetails --->>>>>>', response)
            if (response?.status == '200') {
                Alert.alert('Success ✅', 'Guardian details updated successfully');
                setModalVisible(false);
                resetForm();
            } else {
                throw new Error(response?.message);
            }
        } catch (err) {
            Alert.alert('Error', 'Failed to load students');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>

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
                        👨‍👩‍👦 Guardian Details
                    </Text>

                    <Text style={styles.headerSubtitle}>
                        Manage parent & guardian information
                    </Text>

                </View>

                <View style={{ width: 35 }} />

            </View>

            {/* BUTTON */}
            <View style={{ padding: 20 }}>

                <TouchableOpacity
                    style={styles.mainBtn}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.mainBtnText}>
                        ✏️ Update Guardian Detail
                    </Text>
                </TouchableOpacity>

            </View>

            {/* MODAL */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >

                <View style={styles.modalOverlay}>

                    <View style={styles.modalContainer}>

                        <View style={styles.modalHeader}>

                            <Text style={styles.modalTitle}>
                                👨‍👩‍👦 Update Guardian
                            </Text>

                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={{ fontSize: 22 }}>
                                    ❌
                                </Text>
                            </TouchableOpacity>

                        </View>

                        <ScrollView
                            showsVerticalScrollIndicator={false}
                        >

                            {/* CLASS */}
                            <View style={styles.card}>

                                <Text style={styles.label}>
                                    🏫 Select Class
                                </Text>

                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={selectedClass}
                                        onValueChange={(val) => setSelectedClass(val)}
                                    >
                                        {classes.map((item) => (
                                            <Picker.Item
                                                key={item.value}
                                                label={item.label}
                                                value={item.value}
                                            />
                                        ))}
                                    </Picker>
                                </View>

                            </View>

                            {/* STUDENT */}
                            <View style={styles.card}>

                                <Text style={styles.label}>
                                    🎓 Select Student
                                </Text>

                                <View style={styles.pickerContainer}>
                                    <Picker
                                        selectedValue={selectedStudent}
                                        onValueChange={(val) => {
                                            setSelectedStudent(val)
                                        }}
                                    >
                                        {students.map((item) => (
                                            <Picker.Item
                                                key={item.value}
                                                label={item.label}
                                                value={item.value}
                                            />
                                        ))}
                                    </Picker>
                                </View>

                            </View>

                            {/* FATHER */}
                            <View style={styles.card}>

                                <Text style={styles.sectionTitle}>
                                    👨 Father Details
                                </Text>

                                <TextInput
                                    placeholder="Father Name"
                                    style={styles.input}
                                    value={fatherName}
                                    onChangeText={setFatherName}
                                />

                                <TextInput
                                    placeholder="Father Mobile"
                                    style={styles.input}
                                    keyboardType="phone-pad"
                                    value={fatherMobile}
                                    onChangeText={setFatherMobile}
                                />

                                <TextInput
                                    placeholder="Father Email"
                                    style={styles.input}
                                    value={fatherEmail}
                                    onChangeText={setFatherEmail}
                                />

                                <TextInput
                                    placeholder="Father Occupation"
                                    style={styles.input}
                                    value={fatherOccupation}
                                    onChangeText={setFatherOccupation}
                                />

                            </View>

                            {/* MOTHER */}
                            <View style={styles.card}>

                                <Text style={styles.sectionTitle}>
                                    👩 Mother Details
                                </Text>

                                <TextInput
                                    placeholder="Mother Name"
                                    style={styles.input}
                                    value={motherName}
                                    onChangeText={setMotherName}
                                />

                                <TextInput
                                    placeholder="Mother Mobile"
                                    style={styles.input}
                                    keyboardType="phone-pad"
                                    value={motherMobile}
                                    onChangeText={setMotherMobile}
                                />

                                <TextInput
                                    placeholder="Mother Email"
                                    style={styles.input}
                                    value={motherEmail}
                                    onChangeText={setMotherEmail}
                                />

                                <TextInput
                                    placeholder="Mother Occupation"
                                    style={styles.input}
                                    value={motherOccupation}
                                    onChangeText={setMotherOccupation}
                                />

                            </View>

                            {/* GUARDIAN */}
                            <View style={styles.card}>

                                <Text style={styles.sectionTitle}>
                                    🧑 Guardian Details
                                </Text>

                                <TextInput
                                    placeholder="Guardian Name"
                                    style={styles.input}
                                    value={guardianName}
                                    onChangeText={setGuardianName}
                                />

                                <TextInput
                                    placeholder="Guardian Relation"
                                    style={styles.input}
                                    value={guardianRelation}
                                    onChangeText={setGuardianRelation}
                                />

                                <TextInput
                                    placeholder="Guardian Mobile"
                                    style={styles.input}
                                    keyboardType="phone-pad"
                                    value={guardianMobile}
                                    onChangeText={setGuardianMobile}
                                />

                            </View>

                            {/* OTHER */}
                            <View style={styles.card}>

                                <Text style={styles.sectionTitle}>
                                    💰 Other Details
                                </Text>

                                <TextInput
                                    placeholder="Annual Income"
                                    style={styles.input}
                                    keyboardType="numeric"
                                    value={annualIncome}
                                    onChangeText={setAnnualIncome}
                                />

                                <View style={styles.switchRow}>

                                    <Text style={styles.switchText}>
                                        📍 Is Local Guardian?
                                    </Text>

                                    <Switch
                                        value={isLocalGuardian}
                                        onValueChange={setIsLocalGuardian}
                                    />

                                </View>

                            </View>

                            {/* SUBMIT */}
                            <TouchableOpacity
                                style={styles.submitBtn}
                                onPress={handleSubmit}
                            >
                                <Text style={styles.submitBtnText}>
                                    🚀 Update Guardian Detail
                                </Text>
                            </TouchableOpacity>

                        </ScrollView>

                    </View>

                </View>

            </Modal>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    topHeader: {
        backgroundColor: '#4F46E5',
        paddingTop: 25,
        paddingBottom: 25,
        alignItems: 'center',
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28
    },

    topHeaderText: {
        color: '#fff',
        fontSize: 23,
        fontWeight: '800'
    },

    headerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        marginTop: 5,
        fontSize: 13
    },

    mainBtn: {
        backgroundColor: '#6366f1',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        elevation: 8
    },

    mainBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700'
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        padding: 15
    },

    modalContainer: {
        backgroundColor: '#fff',
        borderRadius: 22,
        padding: 18,
        maxHeight: '92%'
    },

    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0f172a'
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 18,
        marginBottom: 18,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 1,
        borderColor: '#f1f5f9',
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 15,
        color: '#0f172a'
    },

    label: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 10,
        color: '#334155'
    },

    pickerContainer: {
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        borderRadius: 16,
        backgroundColor: '#f8fafc',
        overflow: 'hidden',
    },

    input: {
        backgroundColor: '#f8fafc',
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginBottom: 12,
        borderWidth: 1.5,
        borderColor: '#e2e8f0',
        fontSize: 15,
        color: '#0f172a'
    },

    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5
    },

    switchText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#334155'
    },

    submitBtn: {
        backgroundColor: '#10b981',
        padding: 17,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 20,
        elevation: 8
    },

    submitBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700'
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