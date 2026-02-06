import React from "react";
import {View,FlatList,Text,StyleSheet,Dimensions, TouchableOpacity } from "react-native";
import CartaoPartida from '../compoentes/CartaoPartida';
import { SafeAreaView } from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');
const Largura_cartao = width - 32;

export default function ListaPartidasTela({
    partidas,
    favoritos,
    estou,
    alternarFavorito,
    alternarPartidaAtual,
    obterDistancia,
    navigation,
    erroLocalizacao,
}){
    const partidasOrdenadas =[...partidas].sort((a,b)=> {
        const da= obterDistancia(a);
        const db= obterDistancia(b);

        if(da==null && db== null) return 0;
        if(da==null) return 1;
        if(db==null) return -1;
        return da-db;
    });
    function render({item}){
        const distancia = obterDistancia(item);
        const favorito = favoritos.includes(item.id);
        
        return(
            <CartaoPartida
                partida={item}
                distancia={distancia}
                favorito={favorito}
                onPressDetalhes={()=> 
                    navigation.navigate('DetalhesPartida',{partidaId: item.id})
                }
                onPressFavorito={()=> alternarFavorito(item.id)}
                largura={Largura_cartao}
            />
        );
    }


    return(
        <SafeAreaView style={styles.safe}>
            <View style= {styles.container}>
                <Text style= {styles.tituloTela}>Partidas Proximas</Text>
                
                {erroLocalizacao && (
                    <Text style={styles.aviso}>{erroLocalizacao}</Text>
                )}

                <FlatList
                    data={partidasOrdenadas}
                    keyExtractor={(item) => item.id}
                    renderItem={render}
                    contentContainerStyle={{paddingVertical: 16}}
                />    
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
    headerLinha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    tituloTela: {
        fontSize: 22,
        fontWeight: '700',
        color: '#e5e7eb',
    },
    botaoNovaPartida: {
        backgroundColor: '#f97316',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
    },
    textoBotaoNova: {
        color: '#111827',
        fontWeight: '700',
        fontSize: 14,
    },
    aviso: {
        color: '#f97316',
        marginBottom: 8,
        fontSize: 13,
    },
});