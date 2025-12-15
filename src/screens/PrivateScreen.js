import React, { useContext, useState, useCallback } from 'react';
import { 
    View, Text, StyleSheet, Button, Image, ScrollView, Pressable, TextInput 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { AuthContext } from '../context/AuthContext';
import { readAllVehicles } from '../data/carDB';

export default function PrivateScreen({ navigation }) {
    const { logout, userRole } = useContext(AuthContext);
    const [vehicles, setVehicles] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [filterYear, setFilterYear] = useState("");
    const [filterTrans, setFilterTrans] = useState("");

    const isAdmin = userRole === 'admin';

    // Cargar vehículos desde la BD
    const loadVehicles = () => {
        const data = readAllVehicles();
        setVehicles(data || []);
    };

    useFocusEffect(
        useCallback(() => {
            loadVehicles();
            return () => {};
        }, [])
    );

    const handleLogout = () => logout();

    const navigateToDetail = (vehicleId) => {
        navigation.navigate('VehicleDetail', { vehicleId });
    };

    const navigateToAdd = () => {
        navigation.navigate('AddVehicle');
    };

    // ----------------------------------------------------------------
    //  FILTROS
    // ----------------------------------------------------------------
    const getFilteredVehicles = () => {
        return vehicles.filter(v => {
            const matchesSearch = 
                `${v.make} ${v.model}`.toLowerCase().includes(searchText.toLowerCase());

            const matchesYear = filterYear ? v.year.toString() === filterYear : true;

            const matchesTrans = filterTrans
                ? v.specs.transmission.toLowerCase() === filterTrans.toLowerCase()
                : true;

            return matchesSearch && matchesYear && matchesTrans;
        });
    };

    // ----------------------------------------------------------------
    //  TARJETA DE VEHÍCULO
    // ----------------------------------------------------------------
    const VehicleCard = ({ vehicle }) => (
        <View style={styles.card}>
            <Image source={{ uri: vehicle.imageUrl }} style={styles.image} />

            <View style={styles.textBox}>
                <Text style={styles.cardTitle}>{vehicle.make} {vehicle.model}</Text>
                <Text style={styles.cardText}>{vehicle.year}</Text>

                <View style={styles.specsRow}>
                    <Text style={styles.specText}>⏱️ {vehicle.specs.acceleration}</Text>
                    <Text style={styles.specText}>⚙️ {vehicle.specs.transmission}</Text>
                    <Text style={styles.specText}>💨 {vehicle.specs.maxSpeed}</Text>
                </View>

                <Text style={styles.priceText}>${vehicle.price}</Text>

                <Pressable style={styles.detailButton} onPress={() => navigateToDetail(vehicle.id)}>
                    <Text style={styles.detailButtonText}>Ver detalles</Text>
                </Pressable>
            </View>
        </View>
    );

    // ----------------------------------------------------------------
    //  UI
    // ----------------------------------------------------------------
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.logoutContainer}>
                    <Button title="Cerrar Sesión" color="#e63946" onPress={handleLogout} />
                </View>

                {isAdmin && (
                    <View style={styles.addButtonContainer}>
                        <Button 
                            title="➕ Agregar Vehículo"
                            color="#2a9d8f"
                            onPress={navigateToAdd}
                        />
                    </View>
                )}

                <Text style={styles.title}>Catálogo de Vehículos</Text>

                {/* ------------------- BARRA DE BÚSQUEDA --------------------- */}
                <TextInput
                    style={styles.searchInput}
                    placeholder="🔍 Buscar por marca o modelo..."
                    placeholderTextColor="#ccc"
                    value={searchText}
                    onChangeText={setSearchText}
                />

                {/* ------------------- FILTROS --------------------- */}
                <View style={styles.filterRow}>

                    <TextInput
                        style={styles.filterInput}
                        placeholder="Año"
                        placeholderTextColor="#ccc"
                        keyboardType="numeric"
                        maxLength={4}
                        value={filterYear}
                        onChangeText={setFilterYear}
                    />

                    <TextInput
                        style={styles.filterInput}
                        placeholder="Transmisión (auto/manual)"
                        placeholderTextColor="#ccc"
                        value={filterTrans}
                        onChangeText={setFilterTrans}
                    />

                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollViewContent}>
                {getFilteredVehicles().map(vehicle => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}

                {getFilteredVehicles().length === 0 && (
                    <Text style={styles.noResults}>No se encontraron resultados</Text>
                )}
            </ScrollView>
        </View>
    );
}

// ----------------------------------------------------------------
//  ESTILOS
// ----------------------------------------------------------------
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },

    header: {
        paddingTop: 60,
        backgroundColor: '#333333',
        paddingBottom: 25,
        paddingHorizontal: 15,
    },

    logoutContainer: {
        position: 'absolute',
        top: 45,
        right: 15,
        zIndex: 10,
    },

    addButtonContainer: {
        position: 'absolute',
        top: 45,
        left: 15,
        zIndex: 10,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#E0E0E0',
        // --- CAMBIO APLICADO ---
        marginTop: 15, 
        // -----------------------
        marginBottom: 10,
    },

    searchInput: {
        backgroundColor: '#444',
        padding: 12,
        borderRadius: 10,
        color: '#fff',
        marginTop: 10,
        marginBottom: 10,
    },

    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    filterInput: {
        backgroundColor: '#444',
        padding: 10,
        borderRadius: 10,
        color: '#fff',
        width: '48%',
    },

    scrollViewContent: { paddingVertical: 15 },

    // Tarjeta
    card: {
        backgroundColor: '#fff',
        width: '90%',
        alignSelf: 'center',
        borderRadius: 12,
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        overflow: 'hidden',
    },

    image: {
        width: '100%',
        height: 210,
        resizeMode: 'cover',
    },

    textBox: { padding: 15 },

    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },

    cardText: { fontSize: 16, color: '#666' },

    specsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
    },

    specText: { fontSize: 14, color: '#333' },

    priceText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#e63946',
        textAlign: 'right',
        marginTop: 10,
    },

    detailButton: {
        backgroundColor: '#000',
        paddingVertical: 12,
        borderRadius: 8,
        marginTop: 15,
    },

    detailButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
    },

    noResults: {
        textAlign: 'center',
        marginTop: 30,
        fontSize: 18,
        color: '#777',
    },
});