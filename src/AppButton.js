import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const AppButton = ({ onPress, text }) => {
    return (

        <TouchableOpacity style={styles.buttonInput} onPress={onPress}> {/*vai executar a função que ele receber como parâmetro via prop no app.js*/}
            <Text style={styles.buttonInputText}>VERIFICAR VANTAGEM</Text>
        </TouchableOpacity>

    );
};

const styles = StyleSheet.create({
    buttonInput: {
        backgroundColor: '#62aeff',
        padding: 10,
        borderRadius: 5,
        marginTop: 20,
        width: '90%'
    },
    buttonInputText: { 
        fontSize: 18,
        textAlign: 'center',
        fontWeight: 600
    }
});

export default AppButton;