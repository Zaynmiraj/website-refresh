import { Stack } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function Contact() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Stack.Screen options={{ title: 'Developer Contact' }} />
      <Card style={{ padding: 16 }}>
        <Text variant="titleLarge">👨‍💻 Developer</Text>
        <Text style={{ marginTop: 8 }}>Name: Jane Developer</Text>
        <Text>Email: jane@example.com</Text>
        <Text>GitHub: github.com/janedev</Text>
      </Card>
    </View>
  );
}
