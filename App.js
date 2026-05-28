import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import { cloneElement, use, useState } from 'react';
import ResultCard from './src/ResultCard';
import AppButton from './src/AppButton';

export default function App() {
  const [precoEtanol, setPrecoEtanol] = useState('');
  const [precoGasolina, setPrecoGasolina] = useState('');

  const [vantagem, setVantagem] = useState('');
  const [porcentagemMensagem, setPorcentagemMensagem] = useState('');

  //variável para ativar/desativar card de resultados
  const [resultadoAtivo, setResultadoAtivo] = useState(false);

  const calcularVantagem = () => {
    const valorEtanol = parseFloat(precoEtanol);
    const valorGasolina = parseFloat(precoGasolina);

    if (isNaN(valorEtanol) || isNaN(valorGasolina) || valorGasolina == 0 || valorEtanol == 0) {
      alert('Por favor, insira valores válidos para os valores dos combustíveis!');
      return;
    }

    const porcentagem = (valorEtanol / valorGasolina) * 100;

    if (porcentagem < 70) {
      setVantagem('ETANOL');
    }
    else {
      setVantagem('GASOLINA');
    }

    setPorcentagemMensagem(`${porcentagem.toFixed(1)}`);
    setResultadoAtivo(true); //mostra o resultado apos calcular
  }

  return (

    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>ÁLCOOL OU GASOLINA</Text>
      </View>

      <Image
        style={styles.image}
        source={require('./assets/imagemPosto.jpg')} />

      <View style={styles.inputsContainers}>
        <Text style={styles.textBeforeInput}>Preço do Etanol (R$)</Text>
        <TextInput
          placeholder="Ex: 4.79"
          placeholderTextColor='gray'
          onChangeText={setPrecoEtanol}
          style={styles.input} />
      </View>

      <View style={styles.inputsContainers}>
        <Text style={styles.textBeforeInput}>Preço da Gasolina</Text>
        <TextInput
          placeholder="Ex: 7.59"
          placeholderTextColor='gray'
          onChangeText={setPrecoGasolina}
          style={styles.input} />
      </View>

      <AppButton onPress={calcularVantagem} />

      {/* verifica se o resultadoAtivo é true e só exibe se for true */}
      {resultadoAtivo && (
        <ResultCard
          resultado={vantagem}
          resultadoPorcentagem={porcentagemMensagem}
          onClose={() => setResultadoAtivo(false)}
          //faz o card ficar invisivel criando uma arrow function onClose que aparece no ResultCard também
        />
      )}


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

  header: {
    position: 'absolute',
    top: -4,
    width: '102%',
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: '#000',
    borderStyle: 'solid',
  },

  title: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  image: {
    width: '90%',
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
  },

  inputsContainers: {
    width: '90%'
  },

  textBeforeInput: {
    fontSize: 20
  },

  input: {
    height: 32,
    borderWidth: 1,
    borderColor: '#00000050',
    borderStyle: 'solid',
    borderRadius: 8,
    paddingHorizontal: 4
  }
});
