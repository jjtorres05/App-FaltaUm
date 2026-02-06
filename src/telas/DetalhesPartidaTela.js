import React from 'react';
import { View,Text,StyleSheet,TouchableOpacity,ScrollView } from 'react-native';

export default function({
    route,
    navigation,
    obterPartidaPorId,
    obterDistancia,
    entrarNaPartida,
    sairDaPartida,
    alternarPartidaAtual,
    estou=[]
}){
    const { partidaId} = route.params;
    const partida = obterPartidaPorId(partidaId);

    if(!partida){
        return(
            <View style={styles.container}>
                <Text style={styles.textoVazio}>Partida nao encontrada</Text>
            </View>
        );
    }
    const distancia = obterDistancia(partida);
    const jaEstou = estou.includes(partida.id);

    function handleEntrar(){
        if (jaEstou) return;
        entrarNaPartida(partida.id);
        alternarPartidaAtual && alternarPartidaAtual(partida.id);
        navigation.goBack();
    }
    function handleSair() {
        if(!jaEstou) return;
        sairDaPartida(partida.id);
        alternarPartidaAtual && alternarPartidaAtual(partida.id);
        navigation.goBack();
    }
    return(
        <ScrollView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>{partida.esporte}</Text>
                    <Text style={styles.sub}> Nivel:<Text style={styles.negrito}>{partida.nivel}</Text> 
                </Text>
                <Text style= {styles.sub}>
                    Jogadores atuais: {' '}<Text style={styles.negrito}>{partida.jogadoresAtuais}</Text>
                </Text>
                <Text style= {styles.sub}>
                    Jogadores que faltam:{' '}<Text style={styles.negrito}>{partida.faltamJogadores}</Text>
                </Text>
                <Text style= {styles.sub}>
                    Local:{' '}<Text style={styles.negrito}>{partida.localNome}</Text>
                </Text>
                <Text style= {styles.sub}>
                    Preco:{' '}<Text style={styles.negrito}>{partida.preco}</Text>
                </Text>
                {distancia != null &&(
                    <Text style={styles.sub}>
                        Distancia aprox:{' '}<Text style={styles.negrito}>{distancia.toFixed(1)}Km</Text>
                    </Text>
                )}
                <Text style={styles.descricao}>{partida.descricao}</Text>
            </View>
            {jaEstou ? (
                <TouchableOpacity style={styles.botaoSecundario} onPress={handleSair}>
                    <Text style={styles.textoBotaoSecundario}> Sair da partida</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={styles.botao} onPress={handleEntrar}>
                    <Text style={styles.textoBotao}>Entrar na partida</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    card: {
        backgroundColor: '#0f172a',
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: '#1e293b',
    },
    titulo: {
        fontSize: 22,
        fontWeight: '700',
        color: '#f97316',
        marginBottom: 8,
    },
    sub: {
        fontSize: 14,
        color: '#cbd5f5',
    },
    negrito: {
        fontWeight: '700',
    },
    descricao: {
        fontSize: 14,
        color: '#9ca3af',
        marginTop: 8,
    },

    // Botão laranja "Entrar na partida"
    botao: {
        marginTop: 16,
        backgroundColor: '#f97316',
        paddingVertical: 12,
        borderRadius: 999,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#111827',
        fontWeight: '700',
        fontSize: 16,
    },

    // Botão secundário "Sair da partida"
    botaoSecundario: {
        marginTop: 8,
        marginBottom: 24,
        backgroundColor: 'transparent',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#f97316',
        paddingVertical: 12,
        alignItems: 'center',
    },
    textoBotaoSecundario: {
        color: '#f97316',
        fontWeight: '700',
        fontSize: 16,
    },

    textoVazio: {
        color: '#e5e7eb',
        marginTop: 32,
        textAlign: 'center',
    },
});
