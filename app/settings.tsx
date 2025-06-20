import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

export default function Settings() {
  const [interval, setInterval] = useState('5');

  const saveSettings = () => {
    const minutes = parseInt(interval);
    if (isNaN(minutes) || minutes <= 0) {
      alert('Please enter a valid number');
      return;
    }
    alert(`Refresh interval set to ${minutes} minutes`);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Stack.Screen options={{ title: 'Settings' }} />
      <TextInput
        label="Refresh Interval (minutes)"
        value={interval}
        onChangeText={setInterval}
        keyboardType="numeric"
        mode="outlined"
      />
      <Button mode="contained" onPress={saveSettings} style={{ marginTop: 16 }}>
        Save
      </Button>
    </View>
  );
}
