import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import axios from 'axios';

export default function Cadastro({ navigation }) {
  const [form, setForm] = useState({
    nome: '',
    nascimento: '',
    cpf: '',
    telefone: '',
    email: '',
    endereco: '',
    senha: ''
  });

  const handleChange = (field, value) => setForm({ ...form, [field]: value });

  const cadastrar = async () => {
    if (Object.values(form).some(campo => campo === '')) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    try {
      await axios.post('http://192.168.0.100:3000/usuarios', form);
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      navigation.navigate('Login');
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível cadastrar');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {Object.keys(form).map(field => (
        <TextInput
          key={field}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          style={styles.input}
          secureTextEntry={field === 'senha'}
          value={form[field]}
          onChangeText={text => handleChange(field, text)}
        />
      ))}
      <Button title="Cadastrar" onPress={cadastrar} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
});
