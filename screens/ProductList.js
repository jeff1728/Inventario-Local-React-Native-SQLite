import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { getAllProducts, deleteProduct } from "../services/ProductService";
import { initDB } from "../database/init";

const ProductList = ({ onAddPress, onEditPress }) => {
  const [productos, setProductos] = useState([]);

  const handleDelete = (id) => {
    Alert.alert(
      "Eliminar Producto",
      "¿Estás seguro de que deseas eliminar este producto?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          onPress: async () => {
            try {
              await deleteProduct(id);
              await loadProducts();
            } catch (error) {
              Alert.alert("Error", "No se pudo eliminar el producto");
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  const loadProducts = async () => {
    const data = await getAllProducts();
    setProductos(data);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        await initDB(); // Asegúrate de que la base de datos esté inicializada
        await loadProducts();
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    };
    loadData();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.nombre}>{item.nombre}</Text>
      <Text>Categoría: {item.categoria}</Text>
      <Text>Cantidad: {item.cantidad}</Text>
      <Text style={styles.fecha}>Registrado: {item.fechaRegistro}</Text>
      {/* 
        Botones futuros:
        - Editar  -> abrir pantalla de edición
        - Eliminar -> llamar a deleteProduct(item.id) (que deben implementar)
      */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.btnEdit} onPress={() => onEditPress(item)}>
          <Text style={styles.btnTextEdit}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => handleDelete(item.id)}>
          <Text style={styles.btnTextDelete}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Productos</Text>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay productos registrados</Text>
        }
      />
      {/* Botón para recargar manualmente */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.reloadBtn} onPress={loadProducts}>
          <Text style={styles.reloadText}>Recargar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.addBtn} onPress={onAddPress}>
          <Text style={styles.addText}>Agregar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 40,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    backgroundColor: "white",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  fecha: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  empty: {
    marginTop: 20,
    textAlign: "center",
    color: "#999",
  },
  row: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
  },
  btnDisabled: {
    flex: 1,
    paddingVertical: 6,
    backgroundColor: "#ccc",
    borderRadius: 6,
    alignItems: "center",
  },
  btnText: {
    fontSize: 12,
    color: "#333",
  },
  reloadBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: "#006b3f",
    borderRadius: 8,
    alignItems: "center",
  },
  reloadText: {
    color: "white",
    fontWeight: "600",
  },
  bottomActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  addBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: "#007bff",
    borderRadius: 8,
    alignItems: "center",
  },
  addText: {
    color: "white",
    fontWeight: "600",
  },
  btnDelete: {
    flex: 1,
    paddingVertical: 6,
    backgroundColor: "#dc3545",
    borderRadius: 6,
    alignItems: "center",
  },
  btnTextDelete: {
    fontSize: 12,
    color: "white",
  },
  btnEdit: {
    flex: 1,
    paddingVertical: 6,
    backgroundColor: "#007bff",
    borderRadius: 6,
    alignItems: "center",
  },
  btnTextEdit: {
    fontSize: 12,
    color: "white",
  },
});
