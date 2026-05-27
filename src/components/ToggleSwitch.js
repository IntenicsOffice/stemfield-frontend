import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ToggleSwitch = ({ label, icon, isOn, onToggle, type = 'power' }) => {
  return (
    <View style={styles.toggleContainer}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TouchableOpacity
        style={[
          styles.toggleTrack,
          type === 'power' ? styles.powerTrack : styles.arrowTrack,
          isOn && (type === 'power' ? styles.powerTrackOn : styles.arrowTrackOn)
        ]}
        activeOpacity={0.85}
        onPress={() => onToggle(!isOn)}
      >
        {type === 'power' ? (
          // Solar / Light Toggle
          <View style={[styles.powerKnob, isOn && styles.powerKnobOn]}>
            <Text style={styles.powerIcon}>{icon || '⚡'}</Text>
          </View>
        ) : (
          // Antenna Toggle
          <View style={styles.arrowContainer}>
            <View style={[styles.arrowSide, isOn && styles.arrowSideActive]}>
              <Text style={styles.arrowText}>◀︎</Text>
            </View>
            <View style={[styles.arrowSide, !isOn && styles.arrowSideActive]}>
              <Text style={styles.arrowText}>▶︎</Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  toggleContainer: {
    alignItems: 'center',
  },
  label: {
    fontSize: 15,
    color: '#1e293b',
    marginBottom: 6,
    fontWeight: '600',
  },

  // Power Toggle (Solar Panel / Light)
  powerTrack: {
    width: 140,
    height: 48,
    backgroundColor: '#e2e8f0',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#cbd5e1',
  },
  powerTrackOn: {
    backgroundColor: '#86efac',
    borderColor: '#4ade80',
  },
  powerKnob: {
    width: 72,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  powerKnobOn: {
    left: 64,
  },
  powerIcon: {
    fontSize: 22,
    color: '#166534',
  },

  // Arrow Toggle (Disc Antenna)
  arrowTrack: {
    width: 130,
    height: 46,
    backgroundColor: '#e2e8f0',
    borderRadius: 30,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#cbd5e1',
  },
  arrowTrackOn: {
    backgroundColor: '#bfdbfe',
  },
  arrowContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  arrowSide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e2e8f0',
  },
  arrowSideActive: {
    backgroundColor: '#3b82f6',
  },
  arrowText: {
    fontSize: 24,
    color: '#1e40af',
    fontWeight: 'bold',
  },
});

export default ToggleSwitch;