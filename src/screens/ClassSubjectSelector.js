// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   FlatList,
//   ActivityIndicator,
//   Alert,
//   StatusBar,
//   Modal
// } from 'react-native';

// import { Picker } from '@react-native-picker/picker';
// import {
//   getClass,
//   getAllSubjects,
//   postAssignSubjectToClass,
//   getAllSubjectOfClass
// } from '../../controller/CommonController';

// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useNavigation, useFocusEffect } from '@react-navigation/native';

// const ClassSubjectSelector = () => {
//   const navigation = useNavigation();

//   const [classes, setClasses] = useState([]);
//   const [subjects, setSubjects] = useState([]);
//   const [selectedClass, setSelectedClass] = useState('');
//   const [selectedSubjects, setSelectedSubjects] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [classSubjects, setClassSubjects] = useState([]);
//   const [loadingClassSubjects, setLoadingClassSubjects] = useState(false);
//   const [modalVisible, setModalVisible] = useState(false);



//   /* FETCH */
//   const fetchClasses = async () => {
//     setLoading(true);
//     try {
//       const res = await getClass();
//       if (res?.status == '200') {
//         setClasses([
//           { label: 'Select Class', value: '' },
//           ...res.data.map((i) => ({
//             label: i.name,
//             value: i._id,
//           })),
//         ]);
//       }
//     } catch {
//       Alert.alert('Error', 'Classes load failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchSubjects = async () => {
//     try {
//       const res = await getAllSubjects();
//       if (res?.status === 200) setSubjects(res.data || []);
//     } catch { }
//   };

//   const fetchAllSubjects = async () => {
//     setLoadingClassSubjects(true);
//     try {
//       const res = await getAllSubjectOfClass();
//       if (res?.status === 200) setClassSubjects(res.data || []);
//     } catch {
//       Alert.alert('Error', 'Failed');
//     } finally {
//       setLoadingClassSubjects(false);
//     }
//   };

//   useFocusEffect(
//     React.useCallback(() => {
//       fetchClasses();
//       fetchSubjects();
//       fetchAllSubjects();
//     }, [])
//   );

//   /* TOGGLE */
//   const toggleSubject = (id) => {
//     if (selectedSubjects.includes(id)) {
//       setSelectedSubjects(selectedSubjects.filter((i) => i !== id));
//     } else {
//       setSelectedSubjects([...selectedSubjects, id]);
//     }
//   };

//   /* 🔥 DELETE WHOLE CARD */
//   const handleDeleteCard = (classId) => {
//     Alert.alert(
//       'Delete File',
//       'Are you sure you want to delete this file?',
//       [
//         {
//           text: 'Cancel',
//           style: 'cancel'
//         },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const response = await deleteLessonFile(materialId)
//               if (response?.status === 200 || response?.status === 201) {
//                 Alert.alert('🎉 Success!', 'file deleted successfully', [{ text: 'OK' }]);
//                 fetchLessonData()
//               } else {
//                 console.log('something went wrong')
//               }

//             } catch (error) {
//               console.log(error);
//               Alert.alert('Error', 'File delete failed');
//             }
//           }
//         }
//       ]
//     );
//   };

//   /* SUBJECT ITEM */
//   const renderSubject = ({ item }) => {
//     const selected = selectedSubjects.includes(item._id);

//     return (
//       <TouchableOpacity
//         style={[styles.subjectCard, selected && styles.selectedCard]}
//         onPress={() => toggleSubject(item._id)}
//       >
//         <Text>📘 {item.name}</Text>

//         <View style={[styles.checkbox, selected && styles.checked]}>
//           {selected && <Text style={{ color: '#fff' }}>✓</Text>}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   /* CLASS CARD */
//   const renderClassSubjects = ({ item }) => {
//     return (
//       <View style={styles.classCard}>
//         <View style={styles.classHeader}>
//           <Text style={styles.classTitle}>
//             🏫  {item.name}
//           </Text>

//           <TouchableOpacity onPress={() => handleDeleteCard(item._id)}>
//             <Text style={styles.deleteText}>🗑️</Text>
//           </TouchableOpacity>
//         </View>

//         {item.subjects.length === 0 ? (
//           <Text style={styles.noSubject}>No subjects</Text>
//         ) : (
//           item.subjects.map((sub) => (
//             <Text key={sub.id} style={styles.subjectItem}>
//               • {sub.name}
//             </Text>
//           ))
//         )}
//       </View>
//     );
//   };

//   const handleAssignSubjects = async () => {
//     if (!selectedClass || selectedSubjects.length === 0) {
//       return Alert.alert('Error', 'Select class & subjects');
//     }

//     try {
//       const payload = { subjects: selectedSubjects };
//       const res = await postAssignSubjectToClass(selectedClass, payload);

//       if (res?.status === 200 || res?.status === 201) {
//         Alert.alert('Success');
//         setModalVisible(false);
//         fetchAllSubjects();
//       }
//     } catch {
//       Alert.alert('Error');
//     }
//   };

//   return (
//     <>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
//       <View style={styles.header}>
//         <TouchableOpacity
//           style={styles.backButton}
//           onPress={() => navigation.goBack()}>
//           <Text style={styles.backText}>⬅️ Back</Text>
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>📚 Class Subjects</Text>
//         <View style={{ width: 50 }} />
//       </View>
//       <SafeAreaView style={styles.container}>
//         <TouchableOpacity
//           style={styles.openBtn}
//           onPress={() => setModalVisible(true)}
//         >
//           <Text style={{ color: '#fff' }}>+ Assign Subjects</Text>
//         </TouchableOpacity>

//         {loadingClassSubjects ? (
//           <ActivityIndicator size="large" />
//         ) : (
//           <FlatList
//             data={classSubjects}
//             keyExtractor={(item) => item._id}
//             renderItem={renderClassSubjects}
//           />
//         )}

//         <Modal visible={modalVisible} animationType="slide">
//           <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//               <TouchableOpacity onPress={() => setModalVisible(false)}>
//                 <Text style={styles.backBtn}>⬅️</Text>
//               </TouchableOpacity>
//               <Text style={styles.headerTitle}>Assign Subjects</Text>
//               <View style={{ width: 30 }} />
//             </View>

//             <View style={styles.card}>
//               <Text>Select Class</Text>
//               <Picker
//                 selectedValue={selectedClass}
//                 onValueChange={setSelectedClass}
//               >
//                 {classes.map((c) => (
//                   <Picker.Item
//                     key={c.value}
//                     label={c.label}
//                     value={c.value}
//                   />
//                 ))}
//               </Picker>
//             </View>

//             <FlatList
//               data={subjects}
//               keyExtractor={(item) => item._id}
//               renderItem={renderSubject}
//               contentContainerStyle={{ paddingBottom: 100 }}
//             />

//             <TouchableOpacity
//               style={styles.saveBtn}
//               onPress={handleAssignSubjects}
//             >
//               <Text style={styles.saveText}>💾 Save</Text>
//             </TouchableOpacity>
//           </SafeAreaView>
//         </Modal>
//       </SafeAreaView>
//     </>
//   );
// };

// export default ClassSubjectSelector;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#F1F5F9', padding: 16 },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },

//   backBtn: { fontSize: 22 },

//   headerTitle: { fontSize: 18, fontWeight: '700' },

//   openBtn: {
//     backgroundColor: '#2563EB',
//     padding: 12,
//     borderRadius: 10,
//     marginBottom: 10,
//     alignItems: 'center',
//   },

//   classCard: {
//     backgroundColor: '#fff',
//     padding: 14,
//     borderRadius: 12,
//     marginBottom: 10,
//   },

//   classHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },

//   classTitle: { fontWeight: '700' },

//   subjectItem: { marginTop: 5 },

//   deleteText: { fontSize: 18, color: 'red' },

//   noSubject: { color: '#999', marginTop: 5 },

//   card: {
//     backgroundColor: '#fff',
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 10,
//   },

//   subjectCard: {
//     backgroundColor: '#fff',
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 6,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   selectedCard: { borderColor: '#2563EB', borderWidth: 1 },

//   checkbox: { width: 20, height: 20, borderWidth: 1 },

//   checked: { backgroundColor: '#2563EB' },

//   saveBtn: {
//     position: 'absolute',
//     bottom: 20,
//     left: 16,
//     right: 16,
//     backgroundColor: '#2563EB',
//     padding: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//   },

//   saveText: { color: '#fff', fontWeight: '700' },
//   header: {
//     backgroundColor: '#ffffff',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e2e8f0',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   backButton: {
//     paddingVertical: 6,
//     paddingHorizontal: 8,
//   },
//   backText: {
//     fontSize: 17,
//     color: '#0ea5e9',
//     fontWeight: '600',
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#1e2937',
//   },
// });


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
  StatusBar,
  Modal,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';
import {
  getClass,
  getAllSubjects,
  postAssignSubjectToClass,
  getAllSubjectOfClass,
  deleteClassSubject,
} from '../../controller/CommonController';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const ClassSubjectSelector = () => {
  const navigation = useNavigation();
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [classSubjects, setClassSubjects] = useState([]);
  const [loadingClassSubjects, setLoadingClassSubjects] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  /* FETCH */
  const fetchClasses = async () => {
    try {
      const res = await getClass();
      if (res?.status == '200') {
        setClasses([
          { label: 'Select Class', value: '' },
          ...res.data.map((i) => ({
            label: i.name,
            value: i._id,
          })),
        ]);
      }
    } catch {
      Alert.alert('❌ Error', 'Classes load failed');
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await getAllSubjects();
      if (res?.status === 200) setSubjects(res.data || []);
    } catch { }
  };

  //   /* 🔥 DELETE WHOLE CARD */
  const handleDeleteCard = (classId) => {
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
              const response = await deleteClassSubject(classId)
              if (response?.status === 200 || response?.status === 201) {
                Alert.alert('🎉 Success!', 'file deleted successfully', [{ text: 'OK' }]);
                fetchAllSubjects()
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

  const fetchAllSubjects = async () => {
  setLoadingClassSubjects(true);

  try {
    const res = await getAllSubjectOfClass();
    console.log('res', res);

    if (res?.status === 200) {
      const order = [
        'KG1',
        'KG2',
        'FIRST',
        'SECOND',
        'THIRD',
        'FOURTH',
        'FIFTH',
        'SIXTH',
        'SEVENTH',
        'EIGHTH',
        'NINTH',
        'TENTH',
        'ELEVENTH',
        'TWELFTH',
      ];

      const sortedData = [...(res?.data || [])].sort((a, b) => {
        return order.indexOf(a.name) - order.indexOf(b.name);
      });

      setClassSubjects(sortedData);
    }
  } catch (error) {
    console.log(error);
    Alert.alert('❌ Error', 'Failed');
  } finally {
    setLoadingClassSubjects(false);
  }
};



  useFocusEffect(
    React.useCallback(() => {
      fetchClasses();
      fetchSubjects();
      fetchAllSubjects();
    }, [])
  );

  /* TOGGLE */
  const toggleSubject = (id) => {
    setSelectedSubjects((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  /* SUBJECT ITEM */
  const renderSubject = ({ item }) => {
    const selected = selectedSubjects.includes(item._id);

    return (
      <TouchableOpacity
        style={[styles.subjectCard, selected && styles.selectedCard]}
        onPress={() => toggleSubject(item._id)}
      >
        <Text style={styles.subjectText}>📘 {item.name}</Text>

        <Text style={styles.checkIcon}>
          {selected ? '✅' : '⬜'}
        </Text>
      </TouchableOpacity>
    );
  };

  /* CLASS CARD */
  const renderClassSubjects = ({ item }) => {
    return (
      <View style={styles.classCard}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.classTitle}>🏫 {item.name}</Text>
          <TouchableOpacity onPress={() => handleDeleteCard(item._id)}>
            <Text style={styles.deleteText}>🗑️</Text>
          </TouchableOpacity>
        </View>

        {item.subjects.length === 0 ? (
          <Text style={styles.noSubject}>📭 No subjects assigned</Text>
        ) : (
          <View style={styles.subjectWrap}>
            {item.subjects.map((sub) => (
              <Text key={sub.id} style={styles.subjectBadge}>
                📚 {sub.name}
              </Text>
            ))}
          </View>
        )}
      </View>
    );
  };

  const handleAssignSubjects = async () => {
    if (!selectedClass || selectedSubjects.length === 0) {
      return Alert.alert('⚠️ Warning', 'Select class & subjects');
    }

    try {
      const payload = { subjects: selectedSubjects };
      const res = await postAssignSubjectToClass(selectedClass, payload);

      if (res?.status === 200 || res?.status === 201) {
        Alert.alert('🎉 Success', 'Subjects assigned successfully');
        setModalVisible(false);
        setSelectedSubjects([]);
        fetchAllSubjects();
      }
    } catch {
      Alert.alert('❌ Error', 'Something went wrong');
    }
  };

  return (
    <>
      {/* <StatusBar barStyle="dark-content" backgroundColor="#fff" /> */}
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
            📚 Classes Subjects
          </Text>

          <Text style={styles.headerSubtitle}>
            Assign subjects to classes
          </Text>

        </View>

        <View style={{ width: 35 }} />

      </View>
      <SafeAreaView style={styles.container}>
        {/* <View style={styles.header }>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>⬅️</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>📚 Class Subjects</Text>

          <View style={{ width: 30 }} />
        </View> */}

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.primaryText}>+ Assign Subjects</Text>
        </TouchableOpacity>

        {/* LIST */}
        {loadingClassSubjects ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={classSubjects}
            keyExtractor={(item) => item._id}
            renderItem={renderClassSubjects}
            showsVerticalScrollIndicator={false}
          />
        )}

        {/* MODAL */}
        <Modal visible={modalVisible} animationType="slide">
          <SafeAreaView style={styles.modalContainer}>
            <Text style={styles.modalTitle}>🧩 Assign Subjects</Text>

            <View style={styles.card}>
              <Text style={styles.label}>🏫 Select Class</Text>
              <Picker
                selectedValue={selectedClass}
                onValueChange={setSelectedClass}
              >
                {classes.map((c) => (
                  <Picker.Item key={c.value} label={c.label} value={c.value} />
                ))}
              </Picker>
            </View>

            <FlatList
              data={subjects}
              keyExtractor={(item) => item._id}
              renderItem={renderSubject}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 120 }}
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleAssignSubjects}
            >
              <Text style={styles.saveText}>💾 Save</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>❌ Cancel</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </Modal>
      </SafeAreaView>
    </>
  );
};

export default ClassSubjectSelector;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  back: {
    fontSize: 22,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  primaryBtn: {
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },

  primaryText: {
    color: '#fff',
    fontWeight: '600',
  },

  classCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
  },

  classTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },

  subjectWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  subjectBadge: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
    fontSize: 12,
  },

  noSubject: {
    color: '#999',
  },

  subjectCard: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 2,
  },

  selectedCard: {
    borderWidth: 1,
    borderColor: '#2563EB',
  },

  subjectText: {
    fontSize: 15,
  },

  checkIcon: {
    fontSize: 18,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },

  label: {
    marginBottom: 5,
    fontWeight: '600',
  },

  saveBtn: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontWeight: '700',
  },

  cancelBtn: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
  },

  cancelText: {
    color: '#666',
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