// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   PermissionsAndroid,
//   Platform,
//   Alert,
//   FlatList,
//   ActivityIndicator,
//   StatusBar,
//   Modal,
//   Image,
//   ScrollView,
//   Linking,
//   AppState,
//   LogBox 
// } from 'react-native';
// import BluetoothClassic from 'react-native-bluetooth-classic';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';


// LogBox.ignoreLogs([
//   'VirtualizedLists should never be nested inside plain ScrollViews'
// ]);

// const BluetoothController = () => {
//   const navigation = useNavigation();

//   const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
//   const [devices, setDevices] = useState([]);
//   const [connectedDevice, setConnectedDevice] = useState(null);
//   const [isLoadingPaired, setIsLoadingPaired] = useState(false);
//   const [connecting, setConnecting] = useState(false);

//   useEffect(() => {
//     const initBluetooth = async () => {
//       try {
//         const isEnabled = await BluetoothClassic.isBluetoothEnabled();
//         setBluetoothEnabled(isEnabled);

//         const subscription = BluetoothClassic.onBluetoothEnabled((enabled) => {
//           setBluetoothEnabled(enabled);
//           if (!enabled) {
//             Alert.alert('Bluetooth is Off', 'Please turn on Bluetooth to continue.');
//           }
//         });

//         return () => subscription.remove();
//       } catch (err) {
//         console.log('Init error:', err);
//       }
//     };

//     initBluetooth();
//   }, []);

//   const requestPermissions = async () => {
//     if (Platform.OS !== 'android') return true;

//     try {
//       const permissions = [
//         PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
//         PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
//         PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
//       ];

//       const granted = await PermissionsAndroid.requestMultiple(permissions);

//       const allGranted = Object.values(granted).every(
//         (result) => result === PermissionsAndroid.RESULTS.GRANTED
//       );

//       if (!allGranted) {
//         Alert.alert(
//           'Permission Required',
//           'Bluetooth and Location permissions are required.',
//           [
//             { text: 'Cancel', style: 'cancel' },
//             { text: 'Open Settings', onPress: () => Linking.openSettings() },
//           ]
//         );
//       }

//       return allGranted;
//     } catch (err) {
//       console.error('Permission error:', err);
//       Alert.alert('Error', 'Failed to request permissions.');
//       return false;
//     }
//   };

//   const getPairedDevices = async () => {
//     const hasPerm = await requestPermissions();
//     if (!hasPerm) return;

//     const isEnabled = await BluetoothClassic.isBluetoothEnabled();
//     if (!isEnabled) {
//       Alert.alert(
//         'Bluetooth is Off',
//         'Please turn on Bluetooth first to scan paired devices.'
//       );
//       return;
//     }

//     setIsLoadingPaired(true);
//     try {
//       const paired = await BluetoothClassic.getBondedDevices();
//       setDevices(paired);

//       if (paired.length === 0) {
//         Alert.alert(
//           'No Paired Device Found',
//           'Please go to Settings → Bluetooth and pair with HC-05 first.'
//         );
//       }
//     } catch (err) {
//       Alert.alert('Error', 'Unable to load paired devices.');
//     } finally {
//       setIsLoadingPaired(false);
//     }
//   };

//   const connect = async (device) => {
//     try {
//       setConnecting(true);
//       const connected = await device.connect();
//       if (connected) {
//         setConnectedDevice(device);
//         Alert.alert('Connected!', `${device.name || 'Device'} connected successfully`);
//       }
//     } catch (err) {
//       console.log('Connection error:', err);
//       Alert.alert(
//         'Connection Failed',
//         'Device is off or out of range. Please check and try again.'
//       );
//     } finally {
//       setConnecting(false);
//     }
//   };

//   const sendCommand = async (command) => {
//     if (!connectedDevice) {
//       Alert.alert('Not Connected', 'Please connect to a device first.');
//       return;
//     }
//     try {
//       console.log('command start', command)
//       await connectedDevice.write(command + '\n');
//     } catch (err) {
//       console.log('Send error:', err);
//       Alert.alert('Error', 'Failed to send command.');
//     }
//   };

//   const disconnect = async () => {
//     if (!connectedDevice) return;
//     try {
//       await connectedDevice.disconnect();
//       setConnectedDevice(null);
//       Alert.alert('Disconnected', 'Device disconnected successfully');
//     } catch (err) {
//       console.log(err);
//       setConnectedDevice(null);
//       Alert.alert('Error', 'Failed to disconnect');
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await AsyncStorage.removeItem('accessToken');
//       navigation.replace('Login');
//     } catch (e) {
//       console.log('Logout error:', e);
//     }
//   };

//   return (
//     <SafeAreaProvider style={styles.safeArea}>
//       <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

//       <View style={styles.header}>
//         <Image
//           source={require('../../assets/images/logo.png')}
//           style={{ width: 250, height: 50 }}
//         />
//       </View>

//       <ScrollView
//         style={styles.scrollContainer}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//         bounces={true}
//       >

//         <View style={styles.container}>
//           <View style={styles.statusContainer}>
//             <Text style={styles.statusLabel}>Bluetooth Status</Text>
//             <View style={[
//               styles.statusBadge,
//               bluetoothEnabled ? styles.badgeActive : styles.badgeInactive
//             ]}>
//               <View style={[
//                 styles.statusDot,
//                 { backgroundColor: bluetoothEnabled ? '#22c55e' : '#ef4444' }
//               ]} />
//               <Text style={[
//                 styles.statusText,
//                 { color: bluetoothEnabled ? '#22c55e' : '#ef4444' }
//               ]}>
//                 {bluetoothEnabled ? 'Active ⚡️' : 'Inactive 😴'}
//               </Text>
//             </View>
//           </View>

//           {!connectedDevice ? (
//             <>
//               <View style={{ alignItems: 'center', marginBottom: 16 }}>
//                 <TouchableOpacity
//                   style={styles.scanButton}
//                   onPress={getPairedDevices}
//                   disabled={isLoadingPaired || connecting}
//                   activeOpacity={0.85}
//                 >
//                   {isLoadingPaired ? (
//                     <ActivityIndicator color="#fff" size="small" />
//                   ) : (
//                     <>
//                       <Text style={{ marginRight: 8, fontSize: 18 }}>🔍</Text>
//                       <Text style={styles.scanButtonText}>Scan Paired Devices</Text>
//                     </>
//                   )}
//                 </TouchableOpacity>
//               </View>

//               <View style={styles.listContainer}>
//                 <Text style={styles.devicesTitle}>
//                   Available Devices{' '}
//                   <Text style={{ color: '#3b82f6' }}>ᚼᛒ</Text>
//                 </Text>

//                 <FlatList
//                   data={devices}
//                   keyExtractor={(item) => item.address}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity
//                       style={styles.deviceCard}
//                       onPress={() => connect(item)}
//                       disabled={connecting}
//                       activeOpacity={0.9}
//                     >
//                       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//                         {/* <Text style={{ fontSize: 22, marginRight: 12 }}>🛰️</Text> */}
//                         <Text style={styles.deviceNameText}>
//                           {item.address === '00:00:13:01:67:13'
//                             ? '🛰️ Satellite One'
//                             : (item.name || 'Unknown Device')
//                           }
//                         </Text>
//                       </View>
//                       <Text style={styles.deviceAddress}>{item.address}</Text>
//                     </TouchableOpacity>
//                   )}
//                   ListEmptyComponent={
//                     <View style={styles.emptyContainer}>
//                       <Text style={styles.emptyIcon}>🔍</Text>
//                       <Text style={styles.emptyText}>
//                         {isLoadingPaired
//                           ? 'Loading devices...'
//                           : 'No devices found\nPair your HC-05 and scan again'}
//                       </Text>
//                     </View>
//                   }
//                   contentContainerStyle={{ paddingBottom: 40 }}
//                   showsVerticalScrollIndicator={false}
//                 />
//               </View>
//             </>
//           ) : (
//             <>
//               <View style={styles.controlSection}>
//                 <View style={styles.connectedHeader}>
//                   <Text style={styles.connectedTitle}>Connected Device</Text>
//                   <View style={styles.connectedNameRow}>
//                     <Text style={styles.connectedIcon}>🛰️</Text>
//                     <Text style={styles.connectedName}>
//                       {connectedDevice?.name || 'Satellite'}
//                     </Text>
//                   </View>
//                 </View>


//                 <View style={{ width: '100%', gap: 28 }}>

//                   {/* Stepper Motor Control */}
//                   <View style={styles.sectionCard}>
//                     <Text style={styles.sectionHeader}>Stepper Motor Control</Text>
//                     <View style={styles.buttonRow}>
//                       <TouchableOpacity style={styles.primaryBtn} onPress={() => sendCommand('A')}>
//                         <Text style={styles.btnText}>START ▶️</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.dangerBtn} onPress={() => sendCommand('B')}>
//                         <Text style={styles.btnText}>STOP ⏹️</Text>
//                       </TouchableOpacity>
//                     </View>
//                     <View style={{ ...styles.buttonRow, marginTop: 10 }}>
//                       <TouchableOpacity style={styles.primaryBtn} onPress={() => sendCommand('D1')}>
//                         <Text style={styles.btnText}>FORWORD ➡️</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.dangerBtn} onPress={() => sendCommand('D0')}>
//                         <Text style={styles.btnText}>REVERSE ⬅️</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>

//                   {/* Stepper Speed Control */}
//                   <View style={styles.sectionCard}>
//                     <Text style={styles.sectionHeader}>Stepper Speed Control 🔄⚙️</Text>
//                   
//                       <TouchableOpacity style={styles.speedBtn} onPress={() => sendCommand('V3000')}>
//                         <Text style={styles.btnText}>Slow 🐢</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>

//                   {/* Servo 1 */}
//                   <View style={styles.sectionCard}>
//                     <Text style={styles.sectionHeader}>Servo 1 Control ⚙️⚡️</Text>
//                     <View style={styles.buttonRow}>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('S0')}>
//                         <Text style={styles.btnText}>0°</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('S90')}>
//                         <Text style={styles.btnText}>90°</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('S180')}>
//                         <Text style={styles.btnText}>180°</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>

//                   {/* Servo 2 */}
//                   <View style={styles.sectionCard}>
//                     <Text style={styles.sectionHeader}>Servo 2 Control 🌀⚙️</Text>
//                     <View style={styles.buttonRowThree}>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('T0')}>
//                         <Text style={styles.btnText}>0°</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('T45')}>
//                         <Text style={styles.btnText}>45°</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity style={styles.servoBtn} onPress={() => sendCommand('T90')}>
//                         <Text style={styles.btnText}>90°</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>

//                 </View>

//                 <TouchableOpacity style={styles.disconnectBtn} onPress={disconnect}>
//                   <Text style={styles.disconnectText}>Disconnect Device 🛰️</Text>
//                 </TouchableOpacity>
//               </View>




//             </>
//           )}

//           <Modal transparent visible={connecting} animationType="fade">
//             <View style={styles.modalOverlay}>
//               <View style={styles.loaderBox}>
//                 <ActivityIndicator size="large" color="#3b82f6" />
//                 <Text style={styles.loaderText}>Connecting to device...</Text>
//               </View>
//             </View>
//           </Modal>
//         </View>

//       </ScrollView>
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: { flex: 1, backgroundColor: '#fff' },
//   container: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     paddingVertical: 10,
//   },

//   // Status Bar
//   statusContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#f8fafc',
//     borderRadius: 20,
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     marginBottom: 16,
//     borderWidth: 1,
//     borderColor: '#e2e8f0',
//   },
//   statusLabel: { fontSize: 16, fontWeight: '600', color: '#334155' },
//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 999,
//     borderWidth: 1.5,
//   },
//   badgeActive: { backgroundColor: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.4)' },
//   badgeInactive: { backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.4)' },
//   statusDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
//   statusText: { fontSize: 15, fontWeight: '700' },

//   // Scan Button
//   scanButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#059669',
//     paddingVertical: 14,
//     paddingHorizontal: 24,
//     borderRadius: 12,
//     minWidth: 200,
//   },
//   scanButtonText: { color: '#ecfdf5', fontSize: 16, fontWeight: '600' },

//   // Device List
//   listContainer: { flex: 1 },
//   devicesTitle: {
//     fontSize: 19,
//     fontWeight: '700',
//     color: '#022c22',
//     textAlign: 'center',
//     marginBottom: 12,
//     backgroundColor: '#fff',
//     paddingVertical: 8,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#d1d5db',
//   },
//   deviceCard: {
//     backgroundColor: '#064e3b',
//     borderRadius: 14,
//     padding: 18,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: '#10b981',
//   },
//   deviceNameText: {
//     fontSize: 17,
//     fontWeight: '600',
//     color: 'white',
//     // color: '#34d399',
//     backgroundColor: '#10b981',
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 8,
//   },
//   deviceAddress: { fontSize: 14, color: '#a7f3d0', marginTop: 8 },

//   emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 80 },
//   emptyIcon: { fontSize: 50, color: '#cbd5e1', marginBottom: 12 },
//   emptyText: { textAlign: 'center', color: '#64748b', fontSize: 16, lineHeight: 24 },

//   // Control Section
//   controlSection: { flex: 1 },
//   connectedHeader: { alignItems: 'center', marginBottom: 20 },
//   connectedTitle: { fontSize: 17, color: '#22c55e', marginBottom: 8 },
//   connectedNameRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
//   connectedIcon: { fontSize: 32, color: '#22c55e' },
//   connectedName: { fontSize: 26, fontWeight: 'bold', color: '#22c55e' },

//   // ScrollView
//   scrollContainer: { flex: 1 },
//   scrollContent: { paddingBottom: 100 },

//   // Section Card (Modern Look)
//   sectionCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 20,
//     padding: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.08,
//     shadowRadius: 12,
//     elevation: 5,
//     borderWidth: 1,
//     borderColor: '#f1f5f9',
//   },

//   sectionHeader: {
//     fontSize: 19,
//     fontWeight: '700',
//     color: '#1e293b',
//     marginBottom: 16,
//     textAlign: 'center',
//     letterSpacing: 0.3,
//   },

//   buttonRow: { flexDirection: 'row', gap: 14 },
//   buttonRowThree: { flexDirection: 'row', gap: 10 },

//   // Buttons
//   primaryBtn: {
//     flex: 1,
//     backgroundColor: '#10b981',
//     paddingVertical: 18,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#10b981',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.25,
//     shadowRadius: 10,
//     elevation: 6,
//   },

//   dangerBtn: {
//     flex: 1,
//     backgroundColor: '#ef4444',
//     paddingVertical: 18,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#ef4444',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.25,
//     shadowRadius: 10,
//     elevation: 6,
//   },

//   speedBtn: {
//     flex: 1,
//     backgroundColor: '#f59e0b',
//     paddingVertical: 16,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#f59e0b',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 5,
//   },

//   servoBtn: {
//     flex: 1,
//     backgroundColor: '#3b82f6',
//     paddingVertical: 16,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#3b82f6',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 5,
//   },

//   btnText: {
//     color: '#ffffff',
//     fontSize: 17,
//     fontWeight: '700',
//     letterSpacing: 0.4,
//   },

//   // Disconnect Button
//   disconnectBtn: {
//     marginTop: 20,
//     backgroundColor: '#334155',
//     paddingVertical: 18,
//     borderRadius: 16,
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   disconnectText: { color: '#f87171', fontSize: 17, fontWeight: '600' },

//   // Modal
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loaderBox: {
//     backgroundColor: '#fff',
//     padding: 30,
//     borderRadius: 16,
//     alignItems: 'center',
//     width: 200,
//   },
//   loaderText: { marginTop: 15, fontSize: 16, fontWeight: '600', color: '#334155' },
// });

// export default BluetoothController;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  Alert,
  FlatList,
  ActivityIndicator,
  StatusBar,
  Modal,
  Image,
  ScrollView,
  Linking,
  LogBox
} from 'react-native';
import Slider from '@react-native-community/slider';
import BluetoothClassic from 'react-native-bluetooth-classic';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ToggleSwitch from './ToggleSwitch';
import AsyncStorage from '@react-native-async-storage/async-storage';

LogBox.ignoreLogs([
  'VirtualizedLists should never be nested inside plain ScrollViews'
]);

const BluetoothController = () => {
  const navigation = useNavigation();

  const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
  const [devices, setDevices] = useState([]);
  const [connectedDevice, setConnectedDevice] = useState(null);
  const [isLoadingPaired, setIsLoadingPaired] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [solarOn, setSolarOn] = useState(false);
  const [antennaXOn, setAntennaXOn] = useState(false);
  const [antennaYOn, setAntennaYOn] = useState(false);
  const [lightOn, setLightOn] = useState(false);
  const [servo1Angle, setServo1Angle] = useState(90);
  const [servo2Angle, setServo2Angle] = useState(45);
  const [powerOn, setPowerOn] = useState(false);
  const [fanOn, setFanOn] = useState(false);
  const [smokeOn, setSmokeOn] = useState(false);
  const [fanSpeed, setFanSpeed] = useState(50);
  const [airflowAngle, setAirflowAngle] = useState(90);

  useEffect(() => {
    const initBluetooth = async () => {
      try {
        const isEnabled = await BluetoothClassic.isBluetoothEnabled();
        setBluetoothEnabled(isEnabled);

        const subscription = BluetoothClassic.onBluetoothEnabled((enabled) => {
          setBluetoothEnabled(enabled);
          if (!enabled) {
            Alert.alert('Bluetooth is Off', 'Please turn on Bluetooth to continue.');
          }
        });

        return () => subscription.remove();
      } catch (err) {
        console.log('Init error:', err);
      }
    };

    initBluetooth();
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS !== 'android') return true;

    try {
      const permissions = [
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      ];

      const granted = await PermissionsAndroid.requestMultiple(permissions);

      const allGranted = Object.values(granted).every(
        (result) => result === PermissionsAndroid.RESULTS.GRANTED
      );

      if (!allGranted) {
        Alert.alert(
          'Permission Required',
          'Bluetooth and Location permissions are required.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      }

      return allGranted;
    } catch (err) {
      console.error('Permission error:', err);
      Alert.alert('Error', 'Failed to request permissions.');
      return false;
    }
  };

  const getPairedDevices = async () => {
    const hasPerm = await requestPermissions();
    if (!hasPerm) return;

    const isEnabled = await BluetoothClassic.isBluetoothEnabled();
    if (!isEnabled) {
      Alert.alert(
        'Bluetooth is Off',
        'Please turn on Bluetooth first to scan paired devices.'
      );
      return;
    }

    setIsLoadingPaired(true);
    try {
      const paired = await BluetoothClassic.getBondedDevices();
      setDevices(paired);

      if (paired.length === 0) {
        Alert.alert(
          'No Paired Device Found',
          'Please go to Settings → Bluetooth and pair with HC-05 first.'
        );
      }
    } catch (err) {
      Alert.alert('Error', 'Unable to load paired devices.');
    } finally {
      setIsLoadingPaired(false);
    }
  };

  const connect = async (device) => {
    try {
      setConnecting(true);
      const connected = await device.connect();
      console.log('connected-----------', connected)
      if (connected) {
        setConnectedDevice(device);
        Alert.alert('Connected!', `${device.name || 'Device'} connected successfully`);
      }
    } catch (err) {
      console.log('Connection error:', err);
      Alert.alert(
        'Connection Failed',
        'Device is off or out of range. Please check and try again.'
      );
    } finally {
      setConnecting(false);
    }
  };

  const sendCommand = async (command) => {
    console.log('command---------------', command)
    if (!connectedDevice) {
      Alert.alert('Not Connected', 'Please connect to a device first.');
      return;
    }
    try {
      console.log('Sending command:', command);
      await connectedDevice.write(command + '\n');
    } catch (err) {
      console.log('Send error:', err);
      Alert.alert('Error', 'Failed to send command.');
    }
  };

  const disconnect = async () => {
    if (!connectedDevice) return;
    try {
      await connectedDevice.disconnect();
      setConnectedDevice(null);
      Alert.alert('Disconnected', 'Device disconnected successfully');
    } catch (err) {
      console.log(err);
      setConnectedDevice(null);
      Alert.alert('Error', 'Failed to disconnect');
    }
  };

  return (
    <SafeAreaProvider style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <View style={styles.header}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={{ width: 250, height: 50 }}
        />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={styles.container}>
          <View style={styles.statusContainer}>
            <Text style={styles.statusLabel}>Bluetooth Status</Text>
            <View style={[
              styles.statusBadge,
              bluetoothEnabled ? styles.badgeActive : styles.badgeInactive
            ]}>
              <View style={[
                styles.statusDot,
                { backgroundColor: bluetoothEnabled ? '#22c55e' : '#ef4444' }
              ]} />
              <Text style={[
                styles.statusText,
                { color: bluetoothEnabled ? '#22c55e' : '#ef4444' }
              ]}>
                {bluetoothEnabled ? 'Active ⚡️' : 'Inactive 😴'}
              </Text>
            </View>
          </View>

          {connectedDevice ? (
            <>
              <View style={{ alignItems: 'center', marginBottom: 16 }}>
                <TouchableOpacity
                  style={styles.scanButton}
                  onPress={getPairedDevices}
                  disabled={isLoadingPaired || connecting}
                  activeOpacity={0.85}
                >
                  {isLoadingPaired ? (
                    <ActivityIndicator color="#fff" size="small" />
                  ) : (
                    <>
                      <Text style={{ marginRight: 8, fontSize: 18 }}>🔍</Text>
                      <Text style={styles.scanButtonText}>Scan Paired Devices</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>

              <View style={styles.listContainer}>
                <Text style={styles.devicesTitle}>
                  Available Devices{' '}
                  <Text style={{ color: '#3b82f6' }}>ᚼᛒ</Text>
                </Text>

                <FlatList
                  data={devices}
                  keyExtractor={(item) => item.address}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.deviceCard}
                      onPress={() => connect(item)}
                      disabled={connecting}
                      activeOpacity={0.9}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.deviceNameText}>
                          {item.address === '00:00:13:01:67:13'
                            ? '🛰️ Satellite One'
                            : (item.name || 'Unknown Device')
                          }
                        </Text>
                      </View>
                      <Text style={styles.deviceAddress}>{item.address}</Text>
                    </TouchableOpacity>
                  )}
                  ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                      <Text style={styles.emptyIcon}>🔍</Text>
                      <Text style={styles.emptyText}>
                        {isLoadingPaired
                          ? 'Loading devices...'
                          : 'No devices found\nPair your HC-05 and scan again'}
                      </Text>
                    </View>
                  }
                  contentContainerStyle={{ paddingBottom: 40 }}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            </>
          ) : (
            <>
              <View style={styles.controlSection}>
                <View style={styles.connectedHeader}>
                  <Text style={styles.connectedTitle}>Connected Device</Text>
                  <View style={styles.connectedNameRow}>
                    <Text style={styles.connectedIcon}>🛰️</Text>
                    <Text style={styles.connectedName}>
                      {connectedDevice?.name || 'Satellite'}
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    width: '100%',
                    backgroundColor: '#fff',
                    borderRadius: 14,
                    padding: 12,
                    minHeight: 220,
                    elevation: 3,
                    justifyContent: 'space-between',
                  }}
                >

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>SOLAR</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="☀️"
                          isOn={solarOn}
                          onToggle={(v) => {
                            setSolarOn(v);
                            sendCommand(v ? 'A' : 'B');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>PLATE</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          isOn={antennaYOn}
                          onToggle={(v) => {
                            setAntennaYOn(v);
                            sendCommand(v ? 'D1' : 'D0');
                          }}
                          type="arrow"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>LIGHT</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="💡"
                          isOn={lightOn}
                          onToggle={(v) => {
                            setLightOn(v);
                            sendCommand(v ? 'L1' : 'L0');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                  </View>

                  <View style={{ marginBottom: 14 }}>
                    <Text style={{ fontSize: 11, marginBottom: 6 }}>
                      S1: {Math.round(servo1Angle)}°
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 20, marginHorizontal: 6 }}
                        minimumValue={0}
                        maximumValue={180}
                        step={1}
                        value={servo1Angle}
                        onValueChange={(value) => {
                          setServo1Angle(value);
                          sendCommand(`S${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 9 }}>180</Text>
                    </View>
                  </View>

                  <View style={{ marginTop: 6 }}>
                    <Text style={{ fontSize: 11, marginBottom: 6 }}>
                      S2: {Math.round(servo2Angle)}°
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 20, marginHorizontal: 6 }}
                        minimumValue={0}
                        maximumValue={180}
                        step={1}
                        value={servo2Angle}
                        onValueChange={(value) => {
                          setServo2Angle(value);
                          sendCommand(`T${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 9 }}>180</Text>
                    </View>
                  </View>

                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 20,
                    marginBottom: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 22,
                      marginRight: 8,
                    }}
                  >
                    🌪️
                  </Text>

                  <Text
                    style={{
                      fontSize: 22,
                      fontWeight: '700',
                      color: '#22c55e',
                      textAlign: 'center',
                    }}
                  >
                    Wind Tunnel
                  </Text>
                </View>

                <View
                  style={{
                    width: '100%',
                    backgroundColor: '#fff',
                    borderRadius: 14,
                    padding: 12,
                    minHeight: 260,
                    elevation: 3,
                    justifyContent: 'space-between',
                    marginTop: 16,
                  }}
                >


                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>POWER</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="⚡"
                          isOn={powerOn}
                          onToggle={(v) => {
                            setPowerOn(v);
                            sendCommand(v ? 'P1' : 'P0');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>FAN</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="🌪️"
                          isOn={fanOn}
                          onToggle={(v) => {
                            setFanOn(v);
                            sendCommand(v ? 'F1' : 'F0');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 10, marginBottom: 4 }}>SMOKE</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="💨"
                          isOn={smokeOn}
                          onToggle={(v) => {
                            setSmokeOn(v);
                            sendCommand(v ? 'S1' : 'S0');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                  </View>

                  <View style={{ marginBottom: 14 }}>
                    <Text style={{ fontSize: 11, marginBottom: 6 }}>
                      FAN SPEED: {Math.round(fanSpeed)}%
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 20, marginHorizontal: 6 }}
                        minimumValue={0}
                        maximumValue={100}
                        step={1}
                        value={fanSpeed}
                        onValueChange={(value) => {
                          setFanSpeed(value);
                          sendCommand(`V${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 9 }}>100</Text>
                    </View>
                  </View>

                  <View style={{ marginBottom: 14 }}>
                    <Text style={{ fontSize: 11, marginBottom: 6 }}>
                      AIRFLOW: {Math.round(airflowAngle)}°
                    </Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 20, marginHorizontal: 6 }}
                        minimumValue={0}
                        maximumValue={180}
                        step={1}
                        value={airflowAngle}
                        onValueChange={(value) => {
                          setAirflowAngle(value);
                          sendCommand(`A${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 9 }}>180</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={{
                      backgroundColor: '#ef4444',
                      paddingVertical: 10,
                      borderRadius: 10,
                      alignItems: 'center',
                      marginTop: 6,
                    }}
                    onPress={() => {
                      sendCommand('STOP');
                      setFanOn(false);
                      setSmokeOn(false);
                      setPowerOn(false);
                    }}
                  >
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>
                      EMERGENCY STOP
                    </Text>
                  </TouchableOpacity>

                </View>


                {/* <View
                  style={{
                    width: '100%',
                    backgroundColor: '#fff',
                    borderRadius: 14,
                    padding: 10,
                    elevation: 3,
                  }}
                >

                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9, marginBottom: 2 }}>SOLAR</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="☀️"
                          isOn={solarOn}
                          onToggle={(v) => {
                            setSolarOn(v);
                            sendCommand(v ? 'A' : 'B');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9, marginBottom: 2 }}>PLATE</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          isOn={antennaYOn}
                          onToggle={(v) => {
                            setAntennaYOn(v);
                            sendCommand(v ? 'D1' : 'D0');
                          }}
                          type="arrow"
                        />
                      </View>
                    </View>

                    <View style={{ width: '32%', alignItems: 'center' }}>
                      <Text style={{ fontSize: 9, marginBottom: 2 }}>LIGHT</Text>
                      <View style={{ transform: [{ scale: 0.7 }] }}>
                        <ToggleSwitch
                          icon="💡"
                          isOn={lightOn}
                          onToggle={(v) => {
                            setLightOn(v);
                            sendCommand(v ? 'L1' : 'L0');
                          }}
                          type="power"
                        />
                      </View>
                    </View>

                  </View>

                  <View style={{ marginBottom: 8 }}>
                    <Text style={{ fontSize: 10 }}>S1: {Math.round(servo1Angle)}°</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 8 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 18, marginHorizontal: 4 }}
                        minimumValue={0}
                        maximumValue={180}
                        step={1}
                        value={servo1Angle}
                        onValueChange={(value) => {
                          setServo1Angle(value);
                          sendCommand(`S${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 8 }}>180</Text>
                    </View>
                  </View>

                  <View>
                    <Text style={{ fontSize: 10 }}>S2: {Math.round(servo2Angle)}°</Text>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 8 }}>0</Text>

                      <Slider
                        style={{ flex: 1, height: 18, marginHorizontal: 4 }}
                        minimumValue={0}
                        maximumValue={180}
                        step={1}
                        value={servo2Angle}
                        onValueChange={(value) => {
                          setServo2Angle(value);
                          sendCommand(`T${Math.round(value)}`);
                        }}
                        minimumTrackTintColor="#3b82f6"
                        maximumTrackTintColor="#e2e8f0"
                        thumbTintColor="#1e40af"
                      />

                      <Text style={{ fontSize: 8 }}>180</Text>
                    </View>
                  </View>

                </View> */}

                {/* <View style={{ width: '100%', gap: 20 }}>

                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionHeader}>SOLAR PANEL</Text>
                    <ToggleSwitch
                      label="Solar Panel"
                      icon="☀️"
                      isOn={solarOn}
                      onToggle={(value) => {
                        setSolarOn(value);
                        sendCommand(value ? 'A' : 'B');
                      }}
                      type="power"
                    />
                  </View>

                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionHeader}>SOLAR PLATE</Text>
                    <ToggleSwitch
                      label="Forward / Backward"
                      isOn={antennaYOn}
                      onToggle={(value) => {
                        setAntennaYOn(value);
                        sendCommand(value ? 'D1' : 'D0');
                      }}
                      type="arrow"
                    />
                  </View>

                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionHeader}>LIGHT CONTROL</Text>
                    <ToggleSwitch
                      label="Light"
                      icon="💡"
                      isOn={lightOn}
                      onToggle={(value) => {
                        setLightOn(value);
                        sendCommand(value ? 'L1' : 'L0');
                      }}
                      type="power"
                    />
                  </View>

                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionHeader}>SERVO 1 CONTROL ⚙️⚡️</Text>
                    <View style={styles.sliderContainer}>
                      <Text style={styles.sliderLabel}>Servo 1 Angle</Text>
                      <View style={styles.sliderRow}>
                        <Text style={styles.degree}>0°</Text>
                        <Slider
                          style={styles.slider}
                          minimumValue={0}
                          maximumValue={180}
                          step={1}
                          value={servo1Angle}
                          onValueChange={(value) => {
                            setServo1Angle(value);
                            sendCommand(`S${Math.round(value)}`);
                          }}
                          minimumTrackTintColor="#3b82f6"
                          maximumTrackTintColor="#e2e8f0"
                          thumbTintColor="#1e40af"
                        />
                        <Text style={styles.degree}>180°</Text>
                      </View>
                      <Text style={styles.currentValue}>{Math.round(servo1Angle)}°</Text>
                    </View>
                  </View>

                  <View style={styles.sectionCard}>
                    <Text style={styles.sectionHeader}>SERVO 2 CONTROL 🌀⚙️</Text>
                    <View style={styles.sliderContainer}>
                      <Text style={styles.sliderLabel}>Servo 2 Angle</Text>
                      <View style={styles.sliderRow}>
                        <Text style={styles.degree}>0°</Text>
                        <Slider
                          style={styles.slider}
                          minimumValue={0}
                          maximumValue={180}
                          step={1}
                          value={servo2Angle}
                          onValueChange={(value) => {
                            setServo2Angle(value);
                            sendCommand(`T${Math.round(value)}`);
                          }}
                          minimumTrackTintColor="#3b82f6"
                          maximumTrackTintColor="#e2e8f0"
                          thumbTintColor="#1e40af"
                        />
                        <Text style={styles.degree}>180°</Text>
                      </View>
                      <Text style={styles.currentValue}>{Math.round(servo2Angle)}°</Text>
                    </View>
                  </View>

                </View> */}

                <TouchableOpacity style={styles.disconnectBtn} onPress={disconnect}>
                  <Text style={styles.disconnectText}>Disconnect Device 🛰️</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          <Modal transparent visible={connecting} animationType="fade">
            <View style={styles.modalOverlay}>
              <View style={styles.loaderBox}>
                <ActivityIndicator size="large" color="#3b82f6" />
                <Text style={styles.loaderText}>Connecting to device...</Text>
              </View>
            </View>
          </Modal>
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },

  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingVertical: 10,
  },

  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statusLabel: { fontSize: 16, fontWeight: '600', color: '#334155' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  badgeActive: { backgroundColor: 'rgba(34,197,94,0.1)', borderColor: 'rgba(34,197,94,0.4)' },
  badgeInactive: { backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.4)' },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  statusText: { fontSize: 15, fontWeight: '700' },

  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    minWidth: 200,
  },
  scanButtonText: { color: '#ecfdf5', fontSize: 16, fontWeight: '600' },

  listContainer: { flex: 1 },
  devicesTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#022c22',
    textAlign: 'center',
    marginBottom: 12,
    backgroundColor: '#fff',
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  deviceCard: {
    backgroundColor: '#064e3b',
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#10b981',
  },
  deviceNameText: {
    fontSize: 17,
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#10b981',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  deviceAddress: { fontSize: 14, color: '#a7f3d0', marginTop: 8 },

  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 80 },
  emptyIcon: { fontSize: 50, color: '#cbd5e1', marginBottom: 12 },
  emptyText: { textAlign: 'center', color: '#64748b', fontSize: 16, lineHeight: 24 },

  controlSection: { flex: 1 },
  connectedHeader: { alignItems: 'center', marginBottom: 20 },
  connectedTitle: { fontSize: 17, color: '#22c55e', marginBottom: 8 },
  connectedNameRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  connectedIcon: { fontSize: 32, color: '#22c55e' },
  connectedName: { fontSize: 26, fontWeight: 'bold', color: '#22c55e' },

  scrollContainer: { flex: 1 },
  scrollContent: { paddingBottom: 100 },

  sectionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },

  sectionHeader: {
    fontSize: 19,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: 0.3,
  },

  // Slider Styles
  sliderContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  sliderLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  slider: {
    flex: 1,
    height: 40,
  },
  degree: {
    fontSize: 15,
    color: '#64748b',
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  currentValue: {
    marginTop: 10,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
  },

  disconnectBtn: {
    marginTop: 30,
    backgroundColor: '#334155',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  disconnectText: { color: '#f87171', fontSize: 17, fontWeight: '600' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBox: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    width: 200,
  },
  loaderText: { marginTop: 15, fontSize: 16, fontWeight: '600', color: '#334155' },
});

export default BluetoothController;




