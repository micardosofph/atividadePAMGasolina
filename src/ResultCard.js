import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ResultCard = ({ resultado, resultadoPorcentagem }) => {
  return (
    <View style={styles.ResultCard}>
        <Text >Abasteça com: {resultado}</Text>
        <Text>O etanol está custando {resultadoPorcentagem} da gasolina.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ResultCard: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 20 }
});

export default ResultCard;