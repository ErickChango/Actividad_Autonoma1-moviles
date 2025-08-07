import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { styles } from '../theme/appTheme';

const DivisionScreen = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleDivide = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult('Error: Por favor, ingresa números válidos.');
      return;
    }

    if (a === 0 && b === 0) {
      setResult('Indeterminación (0/0)');
    } else if (b === 0) {
      setResult('Error: La división por cero no es posible.');
    } else {
      setResult(`Resultado: ${a / b}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>División de Números</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Primer Número:</Text>
        <TextInput
          style={styles.input}
          value={num1}
          onChangeText={setNum1}
          keyboardType="numeric"
          placeholder="Ingresa el primer número"
          placeholderTextColor="#6f6f8c"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Segundo Número:</Text>
        <TextInput
          style={styles.input}
          value={num2}
          onChangeText={setNum2}
          keyboardType="numeric"
          placeholder="Ingresa el segundo número"
          placeholderTextColor="#6f6f8c"
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleDivide}
      >
        <Text style={styles.buttonText}>Dividir</Text>
      </TouchableOpacity>

      {result ? <Text style={styles.result}>{result}</Text> : null}
    </View>
  );
};

export default DivisionScreen;
