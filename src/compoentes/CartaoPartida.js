import React from 'react'
import { View,Text,TouchableOpacity,StyleSheet } from 'react-native'

export default function CartaoPartida({
    partida,
    distancia,
    favorito,
    onPressDetalhes,
    onPressFavorito,
    largura,
}){
    return(
        <View style= {[styles.card,{width: largura}]}>
            <Text style={styles.titulo}>{partida.esporte}</Text>
            <Text style={styles.sub}>Nivel: {partida.nivel}</Text>
            <Text style={styles.sub}>Faltam {partida.faltamJogadores} jogadores</Text>
            <Text style={styles.sub}>Local: {partida.localNome}</Text>
            {distancia != null && (
                <Text style={styles.sub}>Distancia: {distancia.toFixed(1)} Km</Text>
            )}
            <Text style={styles.sub}>Preco: {partida.preco}R$</Text>
            <Text style={styles.descricao}>{partida.descricao}</Text>
            <View style={styles.botoesLinha}>
                <TouchableOpacity
                style={styles.botaoMenor}
                onPress={onPressDetalhes}
                >
                    <Text style={styles.textoBotao}>Detalhes</Text>
                </TouchableOpacity>
                <TouchableOpacity
                style={[
                    styles.botaoMenor,favorito &&{backgroundColor:'#facc15' },
                ]}
                onPress={onPressFavorito}
                >
                    <Text
                        style={[
                            styles.textoBotao,favorito && {color: '#1f2933', fontWeight: '700' },
                        ]}
                    >
                        {favorito ? 'Remover favorito': 'Favoritar'}
                    </Text>    
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#0f172a',
        borderRadius: 12,
        padding: 12,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#1e293b',
    },
    titulo: {
        fontSize: 18,
        fontWeight: '700',
        color: '#f97316',
        marginBottom: 4,
    },
    sub: {
        fontSize: 14,
        color: '#cbd5f5',
    },
    descricao: {
        fontSize: 14,
        color: '#9ca3af',
        marginTop: 6,
    },
    botoesLinha: {
        flexDirection: 'row',
        marginTop: 10,
        gap: 8,
    },
    botaoMenor: {
        flex: 1,
        backgroundColor: '#111827',
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#4b5563',
        alignItems: 'center',
    },
    textoBotao: {
        color: '#e5e7eb',
        fontSize: 14,
        fontWeight: '600',
    },
});