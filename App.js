// App.js

import { StatusBar } from 'expo-status-bar';
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack'; 
import { View, ActivityIndicator, StyleSheet } from 'react-native';

// Importaciones del Contexto
import { AuthContext, AuthProvider } from './src/context/AuthContext';

// Importaciones de Pantallas Públicas
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

// ⬇️ Importaciones de Pantallas Privadas (Catálogo)
import PrivateScreen from './src/screens/PrivateScreen';        
import AddVehicleScreen from './src/screens/AddVehicleScreen';  
import VehicleDetailScreen from './src/screens/VehicleDetailScreen'; 
// ⬇️ IMPORTACIÓN AÑADIDA
import EditVehicleScreen from './src/screens/EditVehicleScreen'; 

const Stack = createStackNavigator();

// ----------------------------------------------------
// NAVEGACIÓN PÚBLICA (Acceso antes de iniciar sesión)
// ----------------------------------------------------
const PublicStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
);

// ----------------------------------------------------
// NAVEGACIÓN PRIVADA (Acceso después de iniciar sesión)
// ----------------------------------------------------
const PrivateStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* RUTA PRINCIPAL (Catálogo) */}
        <Stack.Screen name="Home" component={PrivateScreen} /> 
        
        {/* RUTA DE DETALLE (CRUD Lectura/Edición/Eliminación) */}
        <Stack.Screen name="VehicleDetail" component={VehicleDetailScreen} /> 
        
        {/* ⬇️ RUTA AÑADIDA: EDICIÓN (CRUD Actualización) */}
        <Stack.Screen name="EditVehicle" component={EditVehicleScreen} /> 
        
        {/* RUTA DE CREACIÓN (CRUD Crear) */}
        <Stack.Screen name="AddVehicle" component={AddVehicleScreen} /> 
    </Stack.Navigator>
);

// ----------------------------------------------------
// NAVEGADOR PRINCIPAL (Root Navigator)
// ----------------------------------------------------
const RootNavigator = () => {
    const { userToken, isLoading } = useContext(AuthContext);

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {userToken ? <PrivateStack /> : <PublicStack />}
        </NavigationContainer>
    );
};

export default function App() {
    return (
        <AuthProvider>
            <RootNavigator />
            <StatusBar style="auto" />
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});