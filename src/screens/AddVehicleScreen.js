// src/screens/AddVehicleScreen.js

import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    ScrollView, 
    Alert, 
    Button, 
    Pressable 
} from 'react-native';
import { createVehicle } from '../data/carDB'; // Importamos la función CRUD C

export default function AddVehicleScreen({ navigation }) {
    const [formData, setFormData] = useState({
        make: '',
        model: '',
        year: '',
        category: 'Luxury',
        status: 'Disponible',
        imageUrl: '',
        price: '',
        specs: {
            power: '',
            acceleration: '',
            maxSpeed: '',
            transmission: '',
        },
        description: '',
    });

    const handleChange = (name, value) => {
        // Maneja campos simples y los campos anidados de 'specs'
        if (name.startsWith('specs.')) {
            const specName = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                specs: { ...prev.specs, [specName]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSave = () => {
        // Validación simple 
        if (!formData.make || !formData.model || !formData.year || !formData.imageUrl) {
            Alert.alert('Error', 'Por favor, completa los campos principales (Marca, Modelo, Año, Imagen).');
            return;
        }

        // Convertir el año a número si es necesario 
        const dataToSave = {
            ...formData,
            year: parseInt(formData.year),
            price: formData.price.replace(/[^0-9.]/g, ''), // Limpiar el precio si lleva símbolos
        };

        // ⬇️ Llamada CRUD: Crear el vehículo
        createVehicle(dataToSave);

        Alert.alert('Éxito', 'Vehículo agregado al catálogo.');
        
        // Vuelve a la pantalla principal (Catálogo)
        navigation.goBack(); 
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Agregar Nuevo Vehículo</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Información General</Text>
                
                {/* Marca */}
                <Text style={styles.label}>Marca</Text>
                <TextInput
                    style={styles.input}
                    value={formData.make}
                    onChangeText={(text) => handleChange('make', text)}
                    placeholder="Ej: Ferrari"
                />

                {/* Modelo */}
                <Text style={styles.label}>Modelo</Text>
                <TextInput
                    style={styles.input}
                    value={formData.model}
                    onChangeText={(text) => handleChange('model', text)}
                    placeholder="Ej: SF90 Stradale"
                />

                {/* Año */}
                <Text style={styles.label}>Año</Text>
                <TextInput
                    style={styles.input}
                    value={formData.year}
                    onChangeText={(text) => handleChange('year', text)}
                    keyboardType="numeric"
                    placeholder="Ej: 2024"
                />
                
                {/* URL de imagen */}
                <Text style={styles.label}>URL de imagen</Text>
                <TextInput
                    style={styles.input}
                    value={formData.imageUrl}
                    onChangeText={(text) => handleChange('imageUrl', text)}
                    placeholder="https://..."
                />
                
                {/* Precio */}
                <Text style={styles.label}>Precio ($)</Text>
                <TextInput
                    style={styles.input}
                    value={formData.price}
                    onChangeText={(text) => handleChange('price', text)}
                    keyboardType="numeric"
                    placeholder="Ej: 625000"
                />

                <Text style={styles.sectionTitle}>Especificaciones Técnicas</Text>

                {/* Potencia */}
                <Text style={styles.label}>Potencia</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.power}
                    onChangeText={(text) => handleChange('specs.power', text)}
                    placeholder="Ej: 1000 HP"
                />
                
                {/* Aceleración */}
                <Text style={styles.label}>Aceleración (0-100 km/h)</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.acceleration}
                    onChangeText={(text) => handleChange('specs.acceleration', text)}
                    placeholder="Ej: 2.5s"
                />
                
                {/* Velocidad Máxima */}
                <Text style={styles.label}>Velocidad Máxima</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.maxSpeed}
                    onChangeText={(text) => handleChange('specs.maxSpeed', text)}
                    placeholder="Ej: 340 km/h"
                />
                
                {/* Transmisión */}
                <Text style={styles.label}>Transmisión</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.transmission}
                    onChangeText={(text) => handleChange('specs.transmission', text)}
                    placeholder="Ej: 8-speed DCT"
                />
                
                {/* Descripción */}
                <Text style={styles.label}>Descripción</Text>
                <TextInput
                    style={styles.input}
                    value={formData.description}
                    onChangeText={(text) => handleChange('description', text)}
                    placeholder="Escribe una descripción detallada..."
                    multiline
                    numberOfLines={4}
                />
                
                <View style={styles.buttonRow}>
                    <Pressable style={styles.cancelButton} onPress={() => navigation.goBack()}>
                        <Text style={styles.buttonText}>Cancelar</Text>
                    </Pressable>
                    <Pressable style={styles.addButton} onPress={handleSave}>
                        <Text style={styles.buttonText}>Agregar</Text>
                    </Pressable>
                </View>
                
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#333333', 
    },
    header: {
        paddingTop: 50,
        paddingBottom: 15,
        backgroundColor: '#000',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#E0E0E0',
    },
    scrollContent: {
        padding: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#E0E0E0',
        marginTop: 20,
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        color: '#E0E0E0',
        marginBottom: 5,
        marginTop: 10,
    },
    input: {
        backgroundColor: '#FFF',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 8,
        fontSize: 16,
        color: '#000',
        marginBottom: 10,
        minHeight: 40,
        borderWidth: 1,
        borderColor: '#777',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 30,
        marginBottom: 50,
    },
    cancelButton: {
        backgroundColor: '#777',
        paddingVertical: 12,
        borderRadius: 8,
        width: '45%',
        alignItems: 'center',
    },
    addButton: {
        backgroundColor: '#2a9d8f', // Color verde para agregar
        paddingVertical: 12,
        borderRadius: 8,
        width: '45%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});