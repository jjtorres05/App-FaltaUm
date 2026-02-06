import React,{useState} from "react";
import { View,TextInput,Text,StyleSheet, TouchableOpacity } from "react-native";

export default function FormularioPartida({onSubmit,onSelecionarMapa}){
    const [esporte,setEsporte]= useState('');
    const [nivel,setNivel]= useState('');
    const [faltamJogadores,setFaltamJogadores]=useState('');
    const [localNome,setLocalNome]=useState('');
    const [preco,setPreco]=useState('');
    const [descricao,setDescricao]=useState('');
    const [latitude,setLatitude]=useState('');
    const [longitude,setLongitude]=useState('');

    function handleSubmit(){
        if (!esporte || !localNome|| !preco){
            alert('Prencha pelo menos o esporte, local e o preco');
            return;
        }
        const dados = {
            esporte,
            nivel,
            faltamJogadores: Number(faltamJogadores) || 0,
            localNome,
            preco: preco ? Number(preco) : null,
            descricao,
            latitude: latitude ? Number(latitude) : null,
            longitude: longitude ? Number(longitude) : null,
        };
        onSubmit && onSubmit(dados);
    }

    function handleSelecionarMapa(){
        if (typeof onSelecionarMapa !== 'function') {
            alert('Ação de selecionar no mapa não foi configurada.');
            return;
        }

        onSelecionarMapa((coord)=> {
            if(!coord) return;
            setLatitude(coord.latitude.toFixed(6));
            setLongitude(coord.longitude.toFixed(6));
        });
    }




    return(
        <View>
            <Text style={styles.cabeca}>Esporte</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Futebol,Basquete..."
                placeholderTextColor="#9ca3af"
                value={esporte}
                onChangeText={setEsporte}
            />
            <Text style={styles.cabeca}>Nível</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Iniciante, Intermediário, Avançado"
                placeholderTextColor="#9ca3af"
                value={nivel}
                onChangeText={setNivel}
            />

            <Text style={styles.cabeca}>Quantos jogadores faltam?</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: 3"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={faltamJogadores}
                onChangeText={setFaltamJogadores}
            />

            <Text style={styles.cabeca}>Local</Text>
            <TextInput
                style={styles.input}
                placeholder="Nome do lugar"
                placeholderTextColor="#9ca3af"
                value={localNome}
                onChangeText={setLocalNome}
            />
            <Text style={styles.cabeca}>Preco</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: 10"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
                value={preco}
                onChangeText={setPreco}
            />
            <Text style={styles.cabeca}>Descrição</Text>
            <TextInput
                style={[styles.input, { height: 80 }]}
                placeholder="Ex: jogo amistoso, pode chegar 19h, trazer colete..."
                placeholderTextColor="#9ca3af"
                multiline
                value={descricao}
                onChangeText={setDescricao}
            />

            <Text style={styles.cabeca}>
                Latitude (opcional para ordenar por distância)
            </Text>
            <TextInput
                style={styles.input}
                placeholder="-23.31..."
                placeholderTextColor="#9ca3af"
                value={latitude}
                onChangeText={setLatitude}
            />

            <Text style={styles.cabeca}>
                Longitude (opcional para ordenar por distância)
            </Text>
            <TextInput
                style={styles.input}
                placeholder="-51.16..."
                placeholderTextColor="#9ca3af"
                value={longitude}
                onChangeText={setLongitude}
            />
            {/*Botao para abrir o mapa*/}
            <TouchableOpacity style={styles.botaoMapa} onPress={handleSelecionarMapa}>
                <Text style={styles.textoBotaoMapa}> Salecion no mapa</Text>
            </TouchableOpacity>
            {/*Botao para salvar o mapa*/}
            <TouchableOpacity style={styles.botaoSalvar} onPress={handleSubmit}>
                <Text style={styles.textoBotaoSalval}>Salvar Partida</Text>
            </TouchableOpacity>
            </View>
        );
}

const styles = StyleSheet.create({
    cabeca: {
        fontSize: 14,
        color: '#e5e7eb',
        marginTop: 10,
        marginBottom: 4,
    },
    input: {
        backgroundColor: '#0f172a',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#4b5563',
        paddingHorizontal: 10,
        paddingVertical: 8,
        color: '#e5e7eb',
        fontSize: 14,
    },
    botaoMapa: {
    marginTop: 10,
    backgroundColor: '#111827',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#f97316',
    paddingVertical: 8,
    alignItems: 'center',
    },
    textoBotaoMapa: {
        color: '#f97316',
        fontWeight: '600',
    },
    botaoSalvar: {
        marginTop: 12,
        marginBottom: 24,
        backgroundColor: '#f97316',
        borderRadius: 999,
        paddingVertical: 10,
        alignItems: 'center',
    },
    textoBotaoSalvar: {
        color: '#111827',
        fontWeight: '700',
        fontSize: 16,
    },
});