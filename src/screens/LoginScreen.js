// src/screens/LoginScreen.js

import React, { useState, useContext } from 'react'; 
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    Alert, 
    Pressable, 
    Image 
} from 'react-native';

import { AuthContext } from '../context/AuthContext';

// ⚠️ AJUSTA LA EXTENSIÓN SI TU ARCHIVO NO ES .png
const CarnovaLogo = require('../../assets/carnovalogo.jpg'); 

export default function LoginScreen({ navigation }) {
    // Obtener la función 'login' del contexto para manejar el inicio de sesión global
    const { login } = useContext(AuthContext); 
    
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!correo || !password) {
            Alert.alert('Error', 'Debes ingresar correo y contraseña');
            return;
        }

        // 1. Llamar a la función login del contexto.
        // AuthContext.js se encarga de llamar a validateUser(correo, password).
        const success = login(correo, password);

        if (success) {
            // El estado global (userToken) ha cambiado. App.js manejará la redirección.
            console.log('Login exitoso. Redireccionando...');
        } else {
            // Error si validateUser falló
            Alert.alert('Error', 'Correo o contraseña incorrectos');
        }
    };

    // Función para navegar a la pantalla de Registro
    const handleGoToRegister = () => {
        navigation.navigate('Register');
    };

    return (
        <View style={styles.container}>
            
            {/* Header con Logo */}
            <View style={styles.header}>
                <Image 
                    source={CarnovaLogo} 
                    style={styles.logo} 
                    resizeMode="contain"
                />
            </View>

            {/* Contenido */}
            <View style={styles.content}>
                <Text style={styles.welcomeTitle}>Bienvenido</Text>
                <Text style={styles.sessionTitle}>Inicia tu Sesión</Text>

                {/* Correo */}
                <TextInput
                    style={styles.input}
                    placeholder="Correo *"
                    placeholderTextColor="#777"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={correo}
                    onChangeText={setCorreo}
                />

                {/* Contraseña */}
                <TextInput
                    style={styles.input}
                    placeholder="Contraseña *"
                    placeholderTextColor="#777"
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                />

                {/* Botón Continuar (Login) */}
                <Pressable 
                    style={styles.continueButton} 
                    onPress={handleLogin}
                >
                    <Text style={styles.buttonText}>Continuar</Text>
                </Pressable>

                {/* Separador */}
                <View style={styles.separatorContainer}>
                    <View style={styles.separatorLine} />
                    <Text style={styles.separatorText}>O continua con</Text>
                    <View style={styles.separatorLine} />
                </View>

                {/* Botón Regístrate */}
                <Pressable 
                    style={styles.registerButton} 
                    onPress={handleGoToRegister}
                >
                    <Text style={styles.buttonText}>Regístrate</Text>
                </Pressable>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        backgroundColor: '#000',
        alignItems: 'center',
    },
    logo: {
        width: '60%',
        height: 80, 
        marginBottom: 20,
    },
    content: {
        flex: 1,
        paddingHorizontal: 30,
        backgroundColor: '#333333',
        alignItems: 'stretch',
    },
    welcomeTitle: {
        fontSize: 30,
        color: '#E0E0E0',
        textAlign: 'center',
        fontWeight: 'bold',
        marginTop: 30,
    },
    sessionTitle: {
        fontSize: 26,
        color: '#E0E0E0',
        textAlign: 'center',
        fontWeight: '600',
        marginBottom: 40,
    },
    input: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#777',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 10,
        marginBottom: 20,
        fontSize: 16,
        color: '#000',
    },
    continueButton: {
        backgroundColor: 'rgba(128, 128, 128, 0.5)',
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 30,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    registerButton: {
        backgroundColor: 'rgba(128, 128, 128, 0.5)',
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 10, // Menos margen para acercar al separador
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    buttonText: {
        color: '#E0E0E0',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    separatorLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#777',
        marginHorizontal: 10,
    },
    separatorText: {
        color: '#999',
        fontSize: 14,
    },
});