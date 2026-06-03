import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AdBanner() {
  return (
    <View style={[styles.container, { height: 50, backgroundColor: '#333' }]}>
      <Text style={{ color: '#fff' }}>Ad Banner (Hidden on Web)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
