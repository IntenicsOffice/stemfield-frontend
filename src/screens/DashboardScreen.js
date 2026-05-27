import React from 'react';
import { View } from 'react-native';
import BluetoothController from '../components/BluetoothController';


const DashboardScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <BluetoothController />
    </View>
  );
};

export default DashboardScreen;