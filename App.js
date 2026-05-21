import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import ResultCard from './src/ResultCard';
import ResultButton from './src/ResultButton';

export default function App() {
  const [precoEtanol, setPrecoEtanol] = useState('');
  const [precoGasolina, setPrecoGasolina] = useState('');

  return (

    <View style={styles.container}>

      <Text style={styles.title}>ÁLCOOL OU GASOLINA</Text>

      <Image
      style={styles.image}
      source={require('./assets/imagemPosto.jpg')}/>
      <TextInput
        placeholder="Preço do Etanol (R$):"
        placeholderTextColor='gray'
        onChangeText={setPrecoEtanol}
        style={styles.input} />
      <TextInput
        placeholder="Preço da Gasolina (R$):"
        placeholderTextColor='gray'
        onChangeText={setPrecoGasolina}
        style={styles.input} />

      <ResultButton onPress={Resultado(precoEtanol, precoGasolina)}/>


      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: 200,
    marginBottom: 20,
    borderRadius: 10
  },
});
