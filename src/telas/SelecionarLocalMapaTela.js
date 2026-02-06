// src/telas/SelecionarLocalMapaTela.js
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function SelecionarLocalMapaTela({ route, navigation }) {
    const { onSelecionar, localInicial } = route.params || {};

    const [selecionado, setSelecionado] = useState(localInicial || null);

    function handlePressMapa(e) {
        const coord = e.nativeEvent.coordinate;
        setSelecionado(coord);
    }

    function handleConfirmar() {
        if (selecionado && onSelecionar) {
        onSelecionar(selecionado); // devolve lat/long para a NovaPartida
        }
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
        <MapView
            style={StyleSheet.absoluteFill}
            initialRegion={{
            latitude: localInicial?.latitude || -23.31,
            longitude: localInicial?.longitude || -51.17,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
            }}
            onPress={handlePressMapa}
        >
            {selecionado && <Marker coordinate={selecionado} />}
        </MapView>

        <View style={styles.bottomBar}>
            <Text style={styles.info}>
            Toque no mapa para escolher o local da partida.
            </Text>
            <TouchableOpacity style={styles.botao} onPress={handleConfirmar}>
            <Text style={styles.textoBotao}>Confirmar local</Text>
            </TouchableOpacity>
        </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    bottomBar: {
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        backgroundColor: '#020617ee',
        borderRadius: 12,
        padding: 12,
    },
    info: {
        color: '#e5e7eb',
        marginBottom: 8,
        fontSize: 14,
    },
    botao: {
        backgroundColor: '#f97316',
        paddingVertical: 10,
        borderRadius: 999,
        alignItems: 'center',
    },
    textoBotao: {
        color: '#111827',
        fontWeight: '700',
        fontSize: 16,
    },
});
