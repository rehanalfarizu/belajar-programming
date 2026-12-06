import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const status = { booking: 'siap', catalog: 'siap' };

export default function App() {
  const [service, setService] = useState('booking');
  return (
    <View style={styles.body}>
      <Text accessibilityRole="header">Status layanan</Text>
      <Text testID="status">{service}: {status[service]}</Text>
      <Button title="Periksa katalog" onPress={() => setService('catalog')} />
    </View>
  );
}

const styles = StyleSheet.create({ body: { padding: 24, gap: 12, marginTop: 50 } });
