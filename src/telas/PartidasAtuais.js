import React from 'react';
import { View,Text,FlatList,StyleSheet,Dimensions} from 'react-native';
import CartaoPartida from '../compoentes/CartaoPartida';
import { SafeAreaView } from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');
const Largura_cartao = width-32;

export default function PartidasAtuaisTela({
    partidas,
    estou,
    obterDistancia,
    navigation,
}){
    const partidasAtuais = partidas.filter((p)=> estou.includes(p.id));

    function render({item}){
        const distancia = obterDistancia(item);
        const favorito = false;

        return(
            
            <CartaoPartida
            partida={item}
            distancia={distancia}
            favorito={favorito}
            largura={Largura_cartao}
            onPressDetalhes={()=> navigation.navigate('DetalhesPartida', { partidaId: item.id })}
            />
        );
    }

    return(
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.tituloTela}>Suas Partidas</Text>
                {partidasAtuais.length === 0 ? (
                    <View style={styles.caixaVazia}>
                        <Text style={styles.textoVazio}>Voce ainda nao esta numa partida</Text>
                    </View>
                ) : (
                    <FlatList
                        data= {partidasAtuais}
                        keyExtractor={(item)=>item.id}
                        renderItem={render}
                        contentContainerStyle={{paddingBottom:16}}
                    />    
                )}
            </View>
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
    tituloTela: {
        fontSize: 22,
        fontWeight: '700',
        color: '#e5e7eb',
        marginBottom: 12,
    },
    caixaVazia: {
        marginTop: 32,
        padding: 16,
        backgroundColor: '#0f172a',
        borderRadius: 12,
    },
    textoVazio: {
        color: '#9ca3af',
        fontSize: 14,
    },
});