import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const DeviceScreen = () => {
  const handlePress = () => {
    alert('Device button clicked 📱');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Device Screen 📱</Text>
      <Text style={styles.subtitle}>Manage your devices here</Text>

      <View style={styles.buttonContainer}>
        <Button title="Add Device" onPress={handlePress} />
      </View>
    </View>
  );
};

export default DeviceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 20,
  },
  buttonContainer: {
    width: '60%',
  },
});