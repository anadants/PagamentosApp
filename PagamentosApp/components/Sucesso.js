import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Sucesso() {
  return (
    <View style={styles.container}>
      <Text style={styles.msg}>Login realizado com sucesso! 🎉</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    justifyContent: 'center',
    flex: 1,
  },
  msg: {
    fontSize: 20,
    textAlign: 'center',
    color: 'green',
  },
});
