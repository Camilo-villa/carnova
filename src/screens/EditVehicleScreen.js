// src/screens/EditVehicleScreen.js

import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    ScrollView, 
    Alert, 
    Pressable 
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { getVehicleById, updateVehicle } from '../data/carDB'; // CRUD R y U

export default function EditVehicleScreen({ navigation }) {
    const route = useRoute();
    const { vehicleId } = route.params; // Obtenemos el ID del vehículo a editar
    
    // Estado inicial para el formulario
    const [formData, setFormData] = useState({
        make: '',
        model: '',
        year: '',
        category: '',
        status: '',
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

    // 1. Cargar datos del vehículo al iniciar la pantalla
    useEffect(() => {
        const existingVehicle = getVehicleById(vehicleId);
        if (existingVehicle) {
            // Llenar el estado del formulario con los datos existentes
            setFormData(existingVehicle);
        } else {
            Alert.alert('Error', 'Vehículo no encontrado para edición.');
            navigation.goBack();
        }
    }, [vehicleId]);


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
        if (!formData.make || !formData.model || !formData.year || !formData.imageUrl) {
            Alert.alert('Error', 'Por favor, completa los campos principales.');
            return;
        }

        const dataToSave = {
            ...formData,
            year: parseInt(formData.year),
            price: formData.price.toString().replace(/[^0-9.]/g, ''), // Limpiar el precio si lleva símbolos
        };

        // ⬇️ Llamada CRUD: Actualizar el vehículo
        const updated = updateVehicle(vehicleId, dataToSave);

        if (updated) {
            Alert.alert('Éxito', 'Vehículo actualizado correctamente.');
            // Volver a la pantalla de detalle para ver los cambios actualizados
            navigation.goBack(); 
        } else {
            Alert.alert('Error', 'Fallo al actualizar el vehículo.');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Editar Vehículo</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.sectionTitle}>Información General</Text>
                
                {/* Marca */}
                <Text style={styles.label}>Marca</Text>
                <TextInput
                    style={styles.input}
                    value={formData.make}
                    onChangeText={(text) => handleChange('make', text)}
                    placeholder="Marca"
                />

                {/* Modelo */}
                <Text style={styles.label}>Modelo</Text>
                <TextInput
                    style={styles.input}
                    value={formData.model}
                    onChangeText={(text) => handleChange('model', text)}
                    placeholder="Modelo"
                />

                {/* Año */}
                <Text style={styles.label}>Año</Text>
                <TextInput
                    style={styles.input}
                    value={formData.year.toString()} // Aseguramos que sea string para el TextInput
                    onChangeText={(text) => handleChange('year', text)}
                    keyboardType="numeric"
                    placeholder="Año"
                />
                
                {/* URL de imagen */}
                <Text style={styles.label}>URL de imagen</Text>
                <TextInput
                    style={styles.input}
                    value={formData.imageUrl}
                    onChangeText={(text) => handleChange('imageUrl', text)}
                    placeholder="URL de imagen"
                />
                
                {/* Precio */}
                <Text style={styles.label}>Precio ($)</Text>
                <TextInput
                    style={styles.input}
                    value={formData.price.toString()}
                    onChangeText={(text) => handleChange('price', text)}
                    keyboardType="numeric"
                    placeholder="Precio"
                />

                <Text style={styles.sectionTitle}>Especificaciones Técnicas</Text>

                {/* Potencia */}
                <Text style={styles.label}>Potencia</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.power}
                    onChangeText={(text) => handleChange('specs.power', text)}
                    placeholder="Potencia"
                />
                
                {/* Aceleración */}
                <Text style={styles.label}>Aceleración (0-100 km/h)</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.acceleration}
                    onChangeText={(text) => handleChange('specs.acceleration', text)}
                    placeholder="Aceleración"
                />
                
                {/* Velocidad Máxima */}
                <Text style={styles.label}>Velocidad Máxima</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.maxSpeed}
                    onChangeText={(text) => handleChange('specs.maxSpeed', text)}
                    placeholder="Velocidad Máxima"
                />
                
                {/* Transmisión */}
                <Text style={styles.label}>Transmisión</Text>
                <TextInput
                    style={styles.input}
                    value={formData.specs.transmission}
                    onChangeText={(text) => handleChange('specs.transmission', text)}
                    placeholder="Transmisión"
                />
                
                {/* Descripción */}
                <Text style={styles.label}>Descripción</Text>
                <TextInput
                    style={styles.input}
                    value={formData.description}
                    onChangeText={(text) => handleChange('description', text)}
                    placeholder="Descripción detallada..."
                    multiline
                    numberOfLines={4}
                />
                
                <View style={styles.buttonRow}>
                    <Pressable style={styles.cancelButton} onPress={() => navigation.goBack()}>
                        <Text style={styles.buttonText}>Cancelar</Text>
                    </Pressable>
                    <Pressable style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.buttonText}>Guardar Cambios</Text>
                    </Pressable>
                </View>
                
            </ScrollView>
        </View>
    );
}

// Los estilos son similares a AddVehicleScreen.js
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
    saveButton: {
        backgroundColor: '#2a9d8f', // Verde para Guardar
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