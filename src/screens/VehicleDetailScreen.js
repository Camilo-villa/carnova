// src/screens/VehicleDetailScreen.js

import React, { useContext, useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    ScrollView, 
    Image, 
    Pressable, 
    Alert 
} from 'react-native';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { getVehicleById, deleteVehicle } from '../data/carDB'; 
import { AuthContext } from '../context/AuthContext'; 

export default function VehicleDetailScreen({ navigation }) {
    const route = useRoute();
    const { userRole } = useContext(AuthContext);
    const isAdmin = userRole === 'admin';
    const { vehicleId } = route.params; 

    const [vehicle, setVehicle] = useState(null);

    // Función para cargar los datos
    const loadVehicle = () => {
        const foundVehicle = getVehicleById(vehicleId);
        if (foundVehicle) {
            setVehicle(foundVehicle);
        } else {
            Alert.alert('Error', 'Vehículo no encontrado.');
            navigation.goBack();
        }
    };
    
    useFocusEffect(
        React.useCallback(() => {
            loadVehicle();
            return () => {};
        }, [vehicleId])
    );

    // Lógica CRUD D (DELETE - ELIMINAR)
    const handleDelete = () => {
        Alert.alert(
            "Confirmar Eliminación",
            `¿Estás seguro de que deseas eliminar el ${vehicle.make} ${vehicle.model}?`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                { 
                    text: "Eliminar", 
                    style: "destructive",
                    onPress: () => {
                        const success = deleteVehicle(vehicleId);
                        if (success) {
                            Alert.alert('Éxito', 'Vehículo eliminado correctamente.');
                            navigation.navigate('Home'); 
                        } else {
                            Alert.alert('Error', 'No se pudo eliminar el vehículo.');
                        }
                    }
                }
            ]
        );
    };

    // Lógica CRUD U (UPDATE - EDITAR)
    const handleEdit = () => {
        // CONEXIÓN CORREGIDA: Navega a la pantalla de edición
        navigation.navigate('EditVehicle', { vehicleId: vehicle.id });
    };


    if (!vehicle) {
        return <View style={styles.loadingContainer}><Text style={styles.loadingText}>Cargando...</Text></View>;
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                {/* Imagen Principal */}
                <Image 
                    source={{ uri: vehicle.imageUrl }}
                    style={styles.mainImage}
                />

                <View style={styles.detailsBox}>
                    <Text style={styles.title}>{vehicle.make} {vehicle.model}</Text>
                    <Text style={styles.subtitle}>Especificaciones Técnicas</Text>
                    
                    {/* Especificaciones */}
                    <View style={styles.specsGrid}>
                        <View style={styles.specItem}><Text style={styles.specIcon}>⏱️</Text><Text style={styles.specValue}>{vehicle.specs.acceleration}</Text></View>
                        <View style={styles.specItem}><Text style={styles.specIcon}>🐎</Text><Text style={styles.specValue}>{vehicle.specs.power}</Text></View>
                        <View style={styles.specItem}><Text style={styles.specIcon}>⚙️</Text><Text style={styles.specValue}>{vehicle.specs.transmission}</Text></View>
                        <View style={styles.specItem}><Text style={styles.specIcon}>💨</Text><Text style={styles.specValue}>{vehicle.specs.maxSpeed}</Text></View>
                    </View>

                    <View style={styles.divider} />
                    
                    {/* Descripción */}
                    <Text style={styles.subtitle}>Descripción</Text>
                    <Text style={styles.descriptionText}>{vehicle.description}</Text>

                    <View style={styles.divider} />

                    {/* Precio y Año - Sección Corregida */}
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Precio</Text>
                        <Text style={styles.priceValue}>${vehicle.price}</Text>
                    </View>
                    <Text style={styles.yearText}>Año {vehicle.year}</Text>
                    
                    <View style={styles.divider} />
                </View>

                {/* Botones de Acción (Visibles para todos) */}
                <Pressable style={styles.contactButton} onPress={() => Alert.alert('Contacto', 'Contactando asesor...')}>
                    <Text style={styles.contactText}>Contactar Asesor</Text>
                </Pressable>

                {/* BOTONES CRUD ADMINISTRADOR (Condicionales) */}
                {isAdmin && (
                    <View>
                        <Pressable 
                            style={styles.editButton} 
                            onPress={handleEdit} 
                        >
                            <Text style={styles.editButtonText}>Editar Vehículo</Text>
                        </Pressable>
                        <Pressable style={styles.deleteButton} onPress={handleDelete}>
                            <Text style={styles.deleteButtonText}>Eliminar Vehículo</Text>
                        </Pressable>
                    </View>
                )}
                {/* ------------------------------- */}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#333333', 
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#333333',
    },
    loadingText: {
        color: '#E0E0E0',
        fontSize: 18,
    },
    scrollContent: {
        paddingBottom: 40,
        backgroundColor: '#333333',
    },
    mainImage: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },
    detailsBox: {
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#E0E0E0',
        marginBottom: 15,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#E0E0E0',
        marginTop: 15,
        marginBottom: 8,
    },
    descriptionText: {
        fontSize: 14,
        color: '#D0D0D0',
        lineHeight: 20,
    },
    divider: {
        height: 1,
        backgroundColor: '#555',
        marginVertical: 20,
    },
    specsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    specItem: {
        width: '48%', 
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
    },
    specIcon: {
        fontSize: 20,
        marginRight: 5,
    },
    specValue: {
        fontSize: 15,
        color: '#D0D0D0',
        fontWeight: '600',
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    priceLabel: {
        fontSize: 18,
        color: '#D0D0D0',
        fontWeight: 'bold',
    },
    priceValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#e63946',
    },
    yearText: {
        textAlign: 'right',
        color: '#D0D0D0',
        fontSize: 14,
    },
    contactButton: {
        backgroundColor: '#000',
        paddingVertical: 15,
        borderRadius: 8,
        marginHorizontal: 20,
        marginTop: 10,
    },
    contactText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },
    editButton: {
        backgroundColor: '#2a9d8f', 
        paddingVertical: 15,
        borderRadius: 8,
        marginHorizontal: 20,
        marginTop: 10,
    },
    editButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },
    deleteButton: {
        backgroundColor: '#e63946', 
        paddingVertical: 15,
        borderRadius: 8,
        marginHorizontal: 20,
        marginTop: 10,
    },
    deleteButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },
});