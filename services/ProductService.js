// services/ProductService.js
import { openDatabase } from "../database/db";

// Obtiene todos los productos de la tabla
export const getAllProducts = async () => {
  try {
    const db = await openDatabase();
    const result = await db.getAllAsync("SELECT * FROM productos");
    return result;
  } catch (error) {
    console.log("Error al obtener productos", error);
    return [];
  }
};

// Insertar nuevo producto
export const insertProduct = async (nombre, categoria, cantidad) => {
  try {
    const db = await openDatabase();
    const fechaRegistro = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const result = await db.runAsync(
      "INSERT INTO productos (nombre, categoria, cantidad, fechaRegistro) VALUES (?, ?, ?, ?)",
      [nombre, categoria, cantidad, fechaRegistro]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.log("Error al insertar producto", error);
    throw error;
  }
};

// Eliminar producto
export const deleteProduct = async (id) => {
  try {
    const db = await openDatabase();
    await db.runAsync("DELETE FROM productos WHERE id = ?", [id]);
  } catch (error) {
    console.log("Error al eliminar producto", error);
    throw error;
  }
};

// Actualizar producto
export const updateProduct = async (id, nombre, categoria, cantidad) => {
  try {
    const db = await openDatabase();
    await db.runAsync(
      "UPDATE productos SET nombre = ?, categoria = ?, cantidad = ? WHERE id = ?",
      [nombre, categoria, cantidad, id]
    );
  } catch (error) {
    console.log("Error al actualizar producto", error);
    throw error;
  }
};
