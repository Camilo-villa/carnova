// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Alert, 
  Pressable, 
  Image 
} from 'react-native';
import { saveUser } from '../data/usersDB'; // importar nuestro "diccionario"

// Importa el logo (DEBES AJUSTAR ESTA RUTA si es diferente)
const CarnovaLogo = require('../../assets/carnovalogo.jpg'); 

export default function RegisterScreen({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!nombre || !correo || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    // Guardar en el diccionario
    const ok = saveUser(nombre, correo, password);

    if (!ok) {
      Alert.alert('Error', 'Ya existe un usuario con ese correo');
      return;
    }

    Alert.alert('Registro exitoso', 'Ahora puedes iniciar sesión', [
      {
        text: 'Ir a Login',
        onPress: () => navigation.navigate('Login'),
      },
    ]);
  };
  
  // Función para ir a Login (asociada al botón "Iniciar")
  const handleGoToLogin = () => {
    navigation.navigate('Login');
  };


  return (
    <View style={styles.container}>
      {/* Sección del logo (Fondo Negro para coincidir con el diseño) */}
      <View style={styles.header}>
        <Image 
          source={CarnovaLogo} 
          style={styles.logo} 
          resizeMode="contain"
        />
      </View>

      {/* Títulos y campos de registro */}
      <View style={styles.content}>
        <Text style={styles.welcomeTitle}>Bienvenido</Text>
        <Text style={styles.createAccountTitle}>Crear cuenta</Text>

        {/* Campo de Nombre */}
        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu nombre*"
          placeholderTextColor="#777"
          value={nombre}
          onChangeText={setNombre}
        />

        {/* Campo de Correo */}
        <Text style={styles.label}>Correo</Text>
        <TextInput
          style={styles.input}
          placeholder="correo@gmail.com"
          placeholderTextColor="#777"
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        {/* Campo de Contraseña */}
        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu contraseña"
          placeholderTextColor="#777"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Botón de Registrar (Registro) */}
        <Pressable 
          style={styles.registerButton} 
          onPress={handleRegister}
        >
          <Text style={styles.registerButtonText}>Registrar</Text>
        </Pressable>

        {/* Sección de Login */}
        <View style={styles.loginContainer}>
            <Text style={styles.loginQuestion}>¿Tienes una cuenta?</Text>
            {/* Botón de Iniciar */}
            <Pressable 
              style={styles.loginButton} 
              onPress={handleGoToLogin}
            >
              <Text style={styles.loginButtonText}>Iniciar</Text>
            </Pressable>
        </View>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Fondo negro principal
  },
  header: {
    paddingTop: 50, // Espacio superior para el logo
    paddingBottom: 20,
    backgroundColor: '#000000', // Fondo negro para la cabecera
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
    backgroundColor: '#666666', // Fondo gris principal para el contenido de registro
    alignItems: 'stretch', 
  },
  welcomeTitle: {
    fontSize: 30,
    color: '#000', // Título de bienvenida negro
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 30,
  },
  createAccountTitle: {
    fontSize: 26,
    color: '#000', // Título de crear cuenta negro
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 40,
  },
  label: {
    color: '#000', // Texto de las etiquetas negro
    marginTop: 10,
    marginBottom: 4,
    fontWeight: 'bold',
    fontSize: 16,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#777',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10, // Bordes redondeados
    marginBottom: 20,
    fontSize: 16,
    color: '#000',
  },
  registerButton: {
    backgroundColor: '#C0C0C0', // Color gris claro del botón
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 50,
    // Sombra para el efecto 3D
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  registerButtonText: {
    color: '#444', // Texto del botón oscuro
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 40,
    // Alineación para imitar la posición del botón "Iniciar"
  },
  loginQuestion: {
    color: '#000', // Pregunta "¿Tienes una cuenta?" negra
    fontSize: 16,
    marginRight: 15,
  },
  loginButton: {
    backgroundColor: '#C0C0C0', // Color gris claro del botón
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
    // Sombra para el efecto 3D
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginButtonText: {
    color: '#444', // Texto del botón oscuro
    fontSize: 16,
    fontWeight: 'bold',
  }
});