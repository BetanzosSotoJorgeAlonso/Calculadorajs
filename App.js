import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState('');

  const operar = (op) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return setResultado('Ingresa números válidos');
    switch (op) {
      case '+': setResultado(a + b); break;
      case '-': setResultado(a - b); break;
      case '*': setResultado(a * b); break;
      case '/': setResultado(b !== 0 ? a / b : 'Error: ÷0'); break;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora</Text>
      <TextInput style={styles.input} placeholder="Número 1" keyboardType="numeric" onChangeText={setNum1} />
      <TextInput style={styles.input} placeholder="Número 2" keyboardType="numeric" onChangeText={setNum2} />
      <View style={styles.botones}>
        <Button title="+" onPress={() => operar('+')} />
        <Button title="-" onPress={() => operar('-')} />
        <Button title="×" onPress={() => operar('*')} />
        <Button title="÷" onPress={() => operar('/')} />
      </View>
      <Text style={styles.resultado}>Resultado: {resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 },
  titulo: { fontSize: 26, fontWeight: 'bold' },
  input: { borderWidth: 1, padding: 8, width: '70%', borderRadius: 5, textAlign: 'center' },
  botones: { flexDirection: 'row', gap: 10, marginTop: 10 },
  resultado: { fontSize: 20, marginTop: 15 }
});