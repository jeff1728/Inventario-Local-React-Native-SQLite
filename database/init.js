import { openDatabase } from './db';

export const initDB = async () => {
  console.log('Inicializando base de datos...');
  const db = await openDatabase();
  console.log('Base de datos abierta');

  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        categoria TEXT NOT NULL,
        cantidad INTEGER NOT NULL,
        fechaRegistro TEXT NOT NULL
      );
    `);
    console.log('Tabla productos creada o ya existente');
  } catch (error) {
    console.error('Error al crear la tabla productos:', error);
    throw error; // Relanza el error para manejarlo en el componente
  }

  // Verificar si ya hay datos
  const result = await db.getAllAsync('SELECT COUNT(*) as count FROM productos');
  const count = result[0].count;

  // Insertar datos iniciales solo si la tabla está vacía
  if (count === 0) {
    await db.runAsync(
      'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
      ['Laptop HP', 'Electrónica', 5, '2025-11-28']
    );
    await db.runAsync(
      'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
      ['Mouse Logitech', 'Accesorios', 15, '2025-11-28']
    );
    await db.runAsync(
      'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
      ['Teclado Mecánico', 'Accesorios', 8, '2025-11-27']
    );
    await db.runAsync(
      'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
      ['Monitor Samsung 24"', 'Electrónica', 3, '2025-11-26']
    );
    await db.runAsync(
      'INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)',
      ['Audífonos Sony', 'Audio', 12, '2025-11-25']
    );
  }
};
