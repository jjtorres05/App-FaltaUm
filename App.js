import React, { useState, useEffect } from 'react';
import * as Location from 'expo-location';

import {NavigationContainer} from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ListaPartidasTela from  './src/telas/ListaPartidasTela';
import FavoritosTela from './src/telas/FavoritosTela';
import DetalhesPartidatela from './src/telas/DetalhesPartidaTela';
import NovaPartidaTela from './src/telas/NovaPartidaTela';
import PartidasAtuaisTela from './src/telas/PartidasAtuais';

import {calcularDistanciaKm} from './src/distancia'
import SelecionarLocalMapaTela from './src/telas/SelecionarLocalMapaTela';

const PartidasStack = createNativeStackNavigator();
const FavoritosStack = createNativeStackNavigator();
const PartidasAtuaisStack = createNativeStackNavigator();
const NovaPartidaStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function(){
    //Estados iniciais:
    const[partidas, setPartidas] = useState([
        {
            id: '1',
            esporte: 'Futbol',
            nivel: 'Intermedio',
            faltamJogadores: 3,
            jogadoresAtuais: 7,
            localNome: 'Sao Caetano',
            preco: '10',
            descricao: 'Jogo amistoso,tranquilo',
            latitude: -23.3105,
            longitude: -51.1623,
        },
        {
            id: '2',
            esporte: 'Volei',
            nivel: 'alto',
            faltamJogadores: 2,
            jogadoresAtuais: 10,
            localNome: 'Quadras da UEL',
            preco: '10',
            descricao: 'Treino de alto nivel',
            latitude: -23.3201,
            longitude: -51.1702,
        },
    ]);
    //guarda qué partidas son favoritas,
    //para saber cuáles pintar distinto y qué mostrar en la pestaña “Favoritos”.
    const[favoritos, setFavoritos]= useState([]);
    //guarda la ubicación del usuario (lat/long
    //se usa para calcular a que distancia esta el usuario del lugar
    const[localizcaoUsuario, setLocalizacaoUsuario]= useState(null);
    //Guarda el mensaje de error
    const[erroLocaclizacao,setErroLocalizacao]= useState(null);
    const[estou, setEstou]= useState([]);
    //localizacao:
    useEffect(()=>{
        (async ()=>{
            try{
                const{status}=
                    await Location.requestForegroundPermissionsAsync();
                if(status!=='granted'){
                    setErroLocalizacao('permissao para acessar a localizacao denegada');
                    return;
                }
                const posicao = await Location.getCurrentPositionAsync({});
                setLocalizacaoUsuario({
                    latitude: posicao.coords.latitude,
                    longitude: posicao.coords.longitude,
                });   
            }catch (erro){
                console.log('Erro ao obter localizacao: ',erro);
                setErroLocalizacao('Nao foi possivel obter a localizacao');
            }
        })();
    },[]);

    //Funciones de las partidas

    //Adiciona una nueva partida a ListaAtual que ya continen las que ya existian con el estado inicial al final de la lista
    //con los argumentos que vengan en novaPartida
    function adicionarPartida(novaPartida){
        setPartidas((listaAtual)=>[
            ...listaAtual,
            {
                //Genera un ID basado en la hora actua
                id:Date.now().toString(),
                //Al comienzo no hay jugadores
                jogadoresAtuais: 0,
                //copia dentro del objeto props que vienen de novaPartida
                ...novaPartida,
            },
        ]);
    }
    //Adicon uma nova partida  na lista de favorito
    // se ja existe, retira ela da lista 
    function  alternarFavorito(partidaId){
        setFavoritos((listaAtual)=>
            listaAtual.includes(partidaId)
            ? listaAtual.filter((id)=>id!==partidaId):[...listaAtual,partidaId]
        );
    }
    //adicion +1 jogador no atributo de jogadores atuais
    //retira -1 jogador no atributo de faltamjogadores sem diminuir de 0
    function entrarNaPartida(partidaId){
        setPartidas((listaAtual)=>
            listaAtual.map((p)=> p.id === partidaId ? {
                ...p,
                jogadoresAtuais: p.jogadoresAtuais +1,
                faltamJogadores: Math.max(0,p.faltamJogadores-1),
            }:p)
        );
    }
    //retorna a partida que esta sendo procurada(pelo id)
    function obterPartidaPorId(partidaId){
        return partidas.find((p)=> p.id === partidaId);
    }
    //Calcula a distancia do usuario para partida e mostra em KM
    function obterDistanciaParaPartida(partida){
        if(
            !localizcaoUsuario ||
            partida.latitude == null ||
            partida.longitude == null
        ) {
            return null;
        }

        return calcularDistanciaKm(
            localizcaoUsuario.latitude,
            localizcaoUsuario.longitude,
            partida.latitude,
            partida.longitude
        );
    }
    //Faz vc sair da partida +1 faltam jogadores -1 jogadores atuais
    function sairDaPartida(partidaId) {
    setPartidas((listaAtual) =>
        listaAtual.map((p) =>
        p.id === partidaId ? {
                ...p,
                jogadoresAtuais: Math.max(0, p.jogadoresAtuais - 1),
                // quando sai, volta a faltar 1 jogador
                faltamJogadores: p.faltamJogadores + 1,
            }
            : p
        )
    );
    }
    //Tira ou retira uma partida da lista das partidas atuais do usuario
    function  alternarPartidaAtual(partidaId){
        setEstou((listaAtual)=>
            listaAtual.includes(partidaId)
            ? listaAtual.filter((id)=>id!==partidaId):[...listaAtual,partidaId]
        );
    }

    // navegacao entre as Abas, deixamos a navegacao como uma funcao
    // para depois retornarala no "render" e deixar ela mais segmentada
    function PartidasStackScreen(){
        return(
            <PartidasStack.Navigator screenOptions={{headerShown: false}}>

                <PartidasStack.Screen name= "ListaPartidas">
                    {(props)=> (
                        <ListaPartidasTela
                            {...props}
                            partidas={partidas}
                            favoritos={favoritos}
                            estou={estou}
                            alternarFavorito={alternarFavorito}
                            alternarPartidaAtual={alternarPartidaAtual}
                            obterDistancia={obterDistanciaParaPartida}
                            erroLocalizacao={erroLocaclizacao}
                        />
                    )}
                </PartidasStack.Screen>

                <PartidasStack.Screen name ="DetalhesPartida">
                    {(props)=> (
                        <DetalhesPartidatela
                            {...props}
                            obterPartidaPorId={obterPartidaPorId}
                            obterDistancia={obterDistanciaParaPartida}
                            entrarNaPartida={entrarNaPartida}
                            sairDaPartida={sairDaPartida}
                            alternarPartidaAtual={alternarPartidaAtual}
                            estou={estou}
                        />    
                    )}
                </PartidasStack.Screen>



            </PartidasStack.Navigator>
        );
    }

    function FavoritosStackScreen (){
        return(
            <FavoritosStack.Navigator screenOptions={{headerShown: false}}>

                <FavoritosStack.Screen name="ListaFavortios">
                    {(props)=> (
                        <FavoritosTela
                            {...props}
                            partidas={partidas}
                            favoritos={favoritos}
                            alternarFavorito={alternarFavorito}
                            alternarPartidaAtual={alternarPartidaAtual}
                            obterDistancia={obterDistanciaParaPartida}
                        />    
                    )}
                </FavoritosStack.Screen>

                <FavoritosStack.Screen name="DetalhesPartida">
                    {(props)=> (
                        <DetalhesPartidatela
                            {...props}
                            obterPartidaPorId={obterPartidaPorId}
                            obterDistancia={obterDistanciaParaPartida}
                            entrarNaPartida={entrarNaPartida}
                            sairDaPartida={sairDaPartida}
                            alternarPartidaAtual={alternarPartidaAtual}
                            estou={estou}
                        />    
                    )}
                </FavoritosStack.Screen>


            </FavoritosStack.Navigator>
        );
    }
    function PartidasAtuaisStackScreen(){
        return (
            <PartidasAtuaisStack.Navigator screenOptions={{ headerShown: false }}>
                <PartidasAtuaisStack.Screen name="SuasPartidasLista">
                    {(props) => (
                        <PartidasAtuaisTela
                            {...props}
                            partidas={partidas}
                            estou={estou}
                            obterDistancia={obterDistanciaParaPartida}
                        />
                    )}
                </PartidasAtuaisStack.Screen>

                <PartidasAtuaisStack.Screen name="DetalhesPartida">
                    {(props) => (
                        <DetalhesPartidatela
                            {...props}
                            obterPartidaPorId={obterPartidaPorId}
                            obterDistancia={obterDistanciaParaPartida}
                            entrarNaPartida={entrarNaPartida}
                            sairDaPartida={sairDaPartida}
                            alternarPartidaAtual={alternarPartidaAtual}
                            estou={estou}
                        />
                    )}
                </PartidasAtuaisStack.Screen>
            </PartidasAtuaisStack.Navigator>
        );
    }

    function NovaPartidaStackScreen(){
        return (
            <NovaPartidaStack.Navigator screenOptions={{headerShown: false}}>
                <NovaPartidaStack.Screen name="NovaPartidaForm">
                    {(props)=> (
                        <NovaPartidaTela
                            {...props}
                            adicionarPartida={adicionarPartida}
                        />    
                    )
                    }
                </NovaPartidaStack.Screen>
                <NovaPartidaStack.Screen name="SelecionarLocalMapa" component={SelecionarLocalMapaTela}/>
            </NovaPartidaStack.Navigator>
        );
    }

    //Estrutura das Abas
    //faz a organicaco das abas que vao se ligar ao estilo pilha
    //faco isso com o stack navigator e guardando o primer elemento da pilha a funcao AbasNavegacao
    return (
        <NavigationContainer>
        <Tab.Navigator
            screenOptions={{
            headerShown: false,
            tabBarStyle: { backgroundColor: '#020617' },
            tabBarActiveTintColor: '#d9a222ff',
            tabBarInactiveTintColor: '#e5e7eb',
            }}
        >
            <Tab.Screen name="Partidas" component={PartidasStackScreen} />
            <Tab.Screen name="Favoritos" component={FavoritosStackScreen} />
            <Tab.Screen name="Suas Partidas" component={PartidasAtuaisStackScreen}/>
            <Tab.Screen name="Nova partida" component={NovaPartidaStackScreen} />

        </Tab.Navigator>
        </NavigationContainer>
    );


}