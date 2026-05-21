import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Resultado = ({ precoEtanol, precoGasolina }) => {
    const valorEtanol = parseFloat(precoEtanol);
    const valorGasolina = parseFloat(precoGasolina);

    if (isNaN(valorEtanol) || isNaN(valorGasolina)) {
        return 'Por favor, insira valores válidos para ambos os combustíveis.';
    }

    const porcentagem = (valorEtanol / valorGasolina) * 100;

    if (porcentagem < 70) {
        return `Abasteça com: ETANOL. O etanol está custando ${porcentagem.toFixed(1)}% da gasolina.`;
    } else {
        return `Abasteça com: GASOLINA. O etanol está custando ${porcentagem.toFixed(1)}% da gasolina.`;
    }
};

const ResultButton = ({ onPress, text }) => {
    return (

        <TouchableOpacity style={styles.buttonInput}>
            <Text style={styles.buttonInputText}>VERIFICAR VANTAGEM</Text>
        </TouchableOpacity>

    );
};

const styles = StyleSheet.create({
    buttonInput: {
        backgroundColor: '#007BFF',
        padding: 10,
        borderRadius: 5
    },
    buttonText: { fontSize: 16, fontWeight: 'bold' }
});

export default ResultButton;