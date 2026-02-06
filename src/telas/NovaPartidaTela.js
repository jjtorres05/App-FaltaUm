import React from 'react';
import { View,StyleSheet,KeyboardAvoidingView,
    Platform,TouchableWithoutFeedback,Keyboard,ScrollView,Text } from 'react-native';
import FormularioPartida from '../compoentes/FormularioPartida';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NovaPartidaTela({ navigation,adicionarPartida}){
    function handleSalvar(dadosPartida){
        adicionarPartida(dadosPartida);
        navigation.goBack();
    }


    return (
        <SafeAreaView style={styles.safe}> 
            <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.container}>
                <Text style={styles.titulo}>Nova Partida</Text>

                <ScrollView keyboardShouldPersistTaps="handled">
                    <FormularioPartida
                    onSubmit={handleSalvar}
                    onSelecionarMapa={(setCoordsFromForm) => {
                        navigation.navigate('SelecionarLocalMapa', {
                            onSelecionar: (coord) => {
                                if (!coord) return;
                                // atualiza latitude/longitude dentro do formulário
                                setCoordsFromForm(coord);
                            },
                        });
                    }}
                    />
                </ScrollView>
                </View>
            </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView> 
        
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#020617',   // mismo fondo de la tela
    },
    container: {
        flex: 1,
        backgroundColor: '#020617',
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#e5e7eb',
        marginBottom: 12,
    },
});