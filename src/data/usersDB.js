// src/data/usersDB.js

// Este será nuestro "diccionario" de usuarios en memoria
// clave: correo, valor: objeto con nombre, correo, password y rol
const users = {
    // ⬇️ EJEMPLO: Añadimos un administrador por defecto para probar la funcionalidad
    'admin@test.com': { 
        nombre: 'Administrador', 
        correo: 'admin@test.com', 
        password: 'admin', // Contraseña simple solo para prueba
        role: 'admin' 
    }
};

/**
 * Guarda un usuario nuevo.
 * Todos los usuarios creados por este método serán 'standard'.
 */
export function saveUser(nombre, correo, password) {
    if (users[correo]) {
        // ya existe un usuario con ese correo
        return false;
    }

    // ⬇️ MODIFICADO: Añadimos el rol por defecto 'standard'
    users[correo] = { 
        nombre, 
        correo, 
        password, 
        role: 'standard' // Rol por defecto para nuevos registros
    };
    return true;
}

/**
 * Valida un usuario al hacer login.
 * Devuelve:
 * - { ok: true, user: { ...rol } } si está bien
 * - { ok: false, reason: 'not_found' } si no existe
 * - { ok: false, reason: 'wrong_password' } si la contraseña no coincide
 */
export function validateUser(correo, password) {
    const user = users[correo];

    if (!user) {
        return { ok: false, reason: 'not_found' };
    }

    if (user.password !== password) {
        return { ok: false, reason: 'wrong_password' };
    }

    // ⬇️ MODIFICADO: Devolvemos solo la data que necesitamos para el Contexto (incluyendo el rol)
    return { 
        ok: true, 
        user: {
            // Pasamos los datos que necesita LoginScreen:
            email: user.correo,
            role: user.role // ⬅️ CLAVE: Devolvemos el rol del usuario
        }
    };
}