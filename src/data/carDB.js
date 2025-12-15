// src/data/carDB.js

let vehicles = [
  {
    id: 'f1',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2024,
    category: 'Luxury',
    status: 'Disponible',
    price: '625.000',
    imageUrl: 'https://soymotor.com/sites/default/files/2023-06/ferrari-sf90-xx-soymotor.jpg', 
    specs: {
      power: '1000 HP',
      acceleration: '2.5s',
      maxSpeed: '340 km/h',
      transmission: '8-speed DCT',
    },
    description: 'El Ferrari SF90 Stradale es un superdeportivo híbrido enchufable de 1.000 CV, con un V8 biturbo y tres motores eléctricos, tracción total y una aceleración de 0 a 100 km/h en 2.5 s. Combina tecnología de F1 con lujo y diseño italiano.',
  },
  {
    id: 'l2',
    make: 'Lamborghini',
    model: 'Huracán Evo',
    year: 2024,
    category: 'Sport',
    status: 'Disponible',
    price: '287.000',
    imageUrl: 'https://www.lux-mag.com/wp-content/uploads/2024/02/Lambo-Feature.jpg', 
    specs: {
      power: '640 HP',
      acceleration: '2.9s',
      maxSpeed: '325 km/h',
      transmission: '7-speed DCT',
    },
    description: 'El Lamborghini Huracán Evo es la evolución del superdeportivo italiano, que integra un motor V10 atmosférico. Ofrece un control dinámico del vehículo avanzado (LDVI) para una experiencia de conducción superior.',
  },
  {
    id: 'f2',
    make: 'porsche',
    model: 'porsche 911 Turbo S',
    year: 2025,
    category: 'Luxury',
    status: 'Disponible',
    price: '600.000',
    imageUrl: 'https://as2.ftcdn.net/jpg/03/82/39/83/1000_F_382398371_qg9JGKrHhwIGyzXy2V071qe0bwKtTZt9.jpg', 
    specs: {
      power: '1000 HP',
      acceleration: '2.5s',
      maxSpeed: '340 km/h',
      transmission: '8-speed DCT',
    },
    description: 'El pajfd',
  },


  // Puedes añadir más vehículos aquí
];

// ----------------------------------------------------
// FUNCIONES CRUD
// ----------------------------------------------------

// R (Read): Obtener todos los vehículos
export const readAllVehicles = () => {
  return [...vehicles]; 
};

// C (Create): Agregar un nuevo vehículo
export const createVehicle = (newVehicleData) => {
  const newVehicle = {
    id: Date.now().toString(), 
    ...newVehicleData,
  };
  vehicles.push(newVehicle);
  return newVehicle;
};

// U (Update): Actualizar un vehículo existente
export const updateVehicle = (id, updatedData) => {
  const index = vehicles.findIndex(v => v.id === id);
  if (index !== -1) {
    vehicles[index] = { ...vehicles[index], ...updatedData };
    return vehicles[index];
  }
  return null;
};

// D (Delete): Eliminar un vehículo
export const deleteVehicle = (id) => {
  const initialLength = vehicles.length;
  vehicles = vehicles.filter(v => v.id !== id);
  return vehicles.length < initialLength; 
};

// Función para obtener un solo vehículo (útil para la vista de detalle)
export const getVehicleById = (id) => {
  return vehicles.find(v => v.id === id);
};