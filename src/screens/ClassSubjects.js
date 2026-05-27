// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   ActivityIndicator,
//   Alert
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { getSubjectsByClass } from '../../controller/CommonController';


// const ClassSubjects = ({ route }) => {
//   const navigation = useNavigation();
//   const { classId } = route?.params || { classId: '10' };

//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const getDummySubjects = (id) => {
//     if (id === '10' || id === '9') {
//       return [
//         { id: '1', name: 'Mathematics', emoji: '📐', color: '#FF6B6B' },
//         { id: '2', name: 'Science', emoji: '🧪', color: '#4ECDC4' },
//         { id: '3', name: 'Physics', emoji: '⚛️', color: '#45B8D8' },
//         { id: '4', name: 'Chemistry', emoji: '🧪', color: '#F9A825' },
//         { id: '5', name: 'Biology', emoji: '🌿', color: '#4CAF50' },
//         { id: '6', name: 'English', emoji: '📖', color: '#9C27B0' },
//         { id: '7', name: 'Hindi', emoji: '📝', color: '#FF9800' },
//         { id: '8', name: 'Social Science', emoji: '🌍', color: '#2196F3' },
//       ];
//     }
//     return [
//       { id: '1', name: 'Mathematics', emoji: '📐', color: '#FF6B6B' },
//       { id: '2', name: 'Science', emoji: '🔬', color: '#4ECDC4' },
//       { id: '3', name: 'English', emoji: '📚', color: '#9C27B0' },
//       { id: '4', name: 'Hindi', emoji: '📝', color: '#FF9800' },
//       { id: '5', name: 'EVS', emoji: '🌳', color: '#4CAF50' },
//     ];
//   };

//   useEffect(() => {
//     fetchSubjects();

//   }, [classId]);



//   const fetchSubjects = async () => {
//     setLoading(true);

//     try {
//       const response = await getSubjectsByClass(classId);
//       console.log('getSubjectsByClass**************', response)
//       if (response?.status === 200) {
//         setSubjects(response?.data?.subjects || []);
//       } else {
//         setSubjects([]);
//         Alert.alert('Error', response?.message || 'Failed to load subjects');
//       }

//     } catch (error) {
//       console.log('fetchSubjects error:', error);
//       setSubjects([]);
//       Alert.alert('Error', 'Something went wrong while fetching subjects');
//     } finally {
//       setLoading(false);
//     }
//   };


//   const renderSubject = ({ item }) => (
//     <TouchableOpacity
//       style={[styles.card, { backgroundColor: item.color + '15' }]}
//       activeOpacity={0.9}
//       onPress={() => {
//         console.log(`📚 ${item.name} opened!`);
//         navigation.navigate('ClassLessonsScreen', {
//           classId: classId,
//           className: item.name,
//         });
//       }}
//     >
//       <View style={styles.emojiContainer}>
//         <Text style={styles.emoji}>{item.emoji}</Text>
//       </View>
//       <Text style={styles.subjectName}>{item.name}</Text>
//       <View style={styles.dot} />
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

//       {/* 🔥 New Header */}
//       <View style={styles.header}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           style={styles.backBtn}
//         >
//           <Text style={styles.backText}>←</Text>
//         </TouchableOpacity>

//         <View>
//           <Text style={styles.headerSubtitle}>Choose your subject ✨</Text>
//         </View>
//       </View>

//       {loading ? (
//         <View style={styles.loader}>
//           <ActivityIndicator size="large" color="#3B82F6" />
//           <Text style={styles.loadingText}>Fetching subjects...</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={subjects}
//           keyExtractor={(item) => item.id}
//           numColumns={2}
//           contentContainerStyle={styles.listContainer}
//           columnWrapperStyle={styles.row}
//           showsVerticalScrollIndicator={false}
//           renderItem={renderSubject}
//         />
//       )}

//       {!loading && (
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>
//             💡 Tap any subject to explore chapters
//           </Text>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8FAFC',
//   },

//   /* 🔥 HEADER */
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 16,
//     backgroundColor: '#F8FAFC',
//   },
//   backBtn: {
//     width: 44,
//     height: 44,
//     borderRadius: 12,
//     backgroundColor: '#FFFFFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     elevation: 4,
//   },
//   backText: {
//     fontSize: 20,
//     fontWeight: '700',
//   },
//   headerTitle: {
//     fontSize: 26,
//     fontWeight: '800',
//     color: '#1E2937',
//   },
//   headerSubtitle: {
//     fontSize: 15,
//     color: '#64748B',
//     marginTop: 2,
//   },

//   listContainer: {
//     paddingHorizontal: 16,
//     paddingBottom: 30,
//   },
//   row: {
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   card: {
//     width: '48%',
//     borderRadius: 24,
//     padding: 20,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.08,
//     shadowRadius: 20,
//     elevation: 8,
//     borderWidth: 1,
//     borderColor: 'rgba(0,0,0,0.03)',
//   },
//   emojiContainer: {
//     width: 72,
//     height: 72,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 999,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   emoji: {
//     fontSize: 42,
//   },
//   subjectName: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#1E2937',
//     textAlign: 'center',
//     marginBottom: 8,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#3B82F6',
//     opacity: 0.6,
//   },
//   loader: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     marginTop: 12,
//     fontSize: 16,
//     color: '#64748B',
//   },
//   footer: {
//     padding: 16,
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderTopColor: '#F1F5F9',
//   },
//   footerText: {
//     fontSize: 14,
//     color: '#64748B',
//   },
// });

// export default ClassSubjects;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSubjectsByClass } from '../../controller/CommonController';

const ClassSubjects = ({ route }) => {
  const navigation = useNavigation();
  const { classId, className } = route?.params || { classId: '10' };

  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  /* 🔥 SUBJECT EMOJI + COLOR MAP */
  const subjectMeta = {
    Math: { emoji: '📐', color: '#FF6B6B' },
    Mathematics: { emoji: '📐', color: '#FF6B6B' },
    Science: { emoji: '🧪', color: '#4ECDC4' },
    Physics: { emoji: '⚛️', color: '#45B8D8' },
    Chemistry: { emoji: '🧫', color: '#F9A825' },
    Biology: { emoji: '🌿', color: '#4CAF50' },
    English: { emoji: '📖', color: '#9C27B0' },
    Hindi: { emoji: '📝', color: '#FF9800' },
    'Social Science': { emoji: '🌍', color: '#2196F3' },
    Ews: { emoji: '🌱', color: '#66BB6A' },
    EVS: { emoji: '🌳', color: '#4CAF50' },
  };

  useEffect(() => {
    fetchSubjects();
  }, [classId]);

  /* 🔥 FETCH SUBJECTS */
  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const response = await getSubjectsByClass(classId);
      if (response?.status === 200) {
        setSubjects(response?.data?.subjects || []);
      } else {
        setSubjects([]);
        Alert.alert('Error', response?.message || 'Failed to load subjects');
      }
    } catch (error) {
      console.log('fetchSubjects error:', error);
      setSubjects([]);
      Alert.alert('Error', 'Something went wrong while fetching subjects');
    } finally {
      setLoading(false);
    }
  };

  /* 🔥 RENDER SUBJECT */
  const renderSubject = ({ item }) => {
    const meta = subjectMeta[item.name] || {
      emoji: '📚',
      color: '#CBD5F5',
    };

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: meta.color + '15' }]}
        activeOpacity={0.9}
        onPress={() => {
          navigation.navigate('ClassLessonsScreen', {
            classId: classId,
            subjectId: item.id,
            subjectName: item.name,
            className

          });
        }}
      >
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{meta.emoji}</Text>
        </View>

        <Text style={styles.subjectName}>{item.name}</Text>

        <View style={styles.dot} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>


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
            📚 Choose your subject
          </Text>

          <Text style={styles.headerSubtitle}>
            Explore lessons by subject
          </Text>

        </View>

        <View style={{ width: 35 }} />

      </View>

      {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>⬅️ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose your subject</Text>
        <View style={{ width: 50 }} />
      </View> */}

      {/* CONTENT */}
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={styles.loadingText}>Fetching subjects...</Text>
        </View>
      ) : (
        <FlatList
          data={subjects}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContainer}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          renderItem={renderSubject}
        />
      )}

      {!loading && (
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            💡 Tap any subject to explore chapters
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default ClassSubjects;

/* 🎨 STYLES */
const styles = StyleSheet.create({
  container: { flex: 1 },
  // backText: {
  //   fontSize: 20,
  //   fontWeight: '700',
  // },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  card: {
    width: '48%',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    marginTop: 20
  },

  emojiContainer: {
    width: 72,
    height: 72,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  emoji: {
    fontSize: 42,
  },

  subjectName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E2937',
    textAlign: 'center',
    marginBottom: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3B82F6',
    opacity: 0.6,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#64748B',
  },

  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },

  footerText: {
    fontSize: 14,
    color: '#64748B',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 20
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  // backText: {
  //   fontSize: 17,
  //   color: '#0ea5e9',
  //   fontWeight: '600',
  // },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e2937',
  },
  topHeader: {
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 11,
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