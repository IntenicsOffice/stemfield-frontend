import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import DashboardScreen from '../screens/DashboardScreen';
import SettingsScreen from '../screens/Settings';
import HomeScreen from '../screens/Home';
import DeviceScreen from '../screens/DeviceScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <Text>🏠︎</Text>,
        }}
      />
      <Tab.Screen
        name="SmartDevices"
        component={DashboardScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 24 }}>📡</Text>,
          tabBarLabel: 'Devices',
        }}
      />
      <Tab.Screen
        name="Setting"
        component={SettingsScreen}
        options={{
          tabBarIcon: () => <Text>⚙️</Text>,
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;