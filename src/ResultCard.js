import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ResultCard = ({ resultado, resultadoPorcentagem, onClose }) => {
  return (
    <View style={styles.ResultCard}>

      <Text onPress={onClose} style={styles.closePopUp}>X</Text>

      <Text style={styles.textCard}>Abasteça com: <Text style={styles.textResult}>{resultado}</Text></Text>
      <Text style={styles.textCard}>O etanol está custando {resultadoPorcentagem}% da gasolina.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ResultCard: {
    justifyContent: 'center', alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#000',
    borderStyle: 'solid',
    marginTop: 20,
    width: '90%'
  },

  textCard: {
    fontSize: 12.9
  },

  textResult: {
    fontWeight: 'bold',
    color: '#2eb94f',
  },

  closePopUp: {
    position: 'absolute',
    top: 4,
    right: 8,
    fontWeight: '400',
    fontSize: 20
  },
});

export default ResultCard;