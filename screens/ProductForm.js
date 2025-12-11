import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from "react-native";
import { insertProduct, updateProduct } from "../services/ProductService";

const ProductForm = ({ onGoBack, onProductAdded, product }) => {
    const [nombre, setNombre] = useState(product ? product.nombre : "");
    const [categoria, setCategoria] = useState(product ? product.categoria : "");
    const [cantidad, setCantidad] = useState(product ? product.cantidad.toString() : "");

    const handleSave = async () => {
        if (!nombre || !categoria || !cantidad) {
            Alert.alert("Error", "Por favor completa todos los campos");
            return;
        }

        try {
            if (product) {
                await updateProduct(product.id, nombre, categoria, parseInt(cantidad, 10));
                Alert.alert("Éxito", "Producto actualizado correctamente");
            } else {
                await insertProduct(nombre, categoria, parseInt(cantidad, 10));
                Alert.alert("Éxito", "Producto agregado correctamente");
            }
            if (onProductAdded) onProductAdded();
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "No se pudo guardar el producto");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{product ? "Editar Producto" : "Nuevo Producto"}</Text>

            <Text style={styles.label}>Nombre</Text>
            <TextInput
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
                placeholder="Ej: Monitor LED"
            />

            <Text style={styles.label}>Categoría</Text>
            <TextInput
                style={styles.input}
                value={categoria}
                onChangeText={setCategoria}
                placeholder="Ej: Electrónica"
            />

            <Text style={styles.label}>Cantidad</Text>
            <TextInput
                style={styles.input}
                value={cantidad}
                onChangeText={setCantidad}
                placeholder="Ej: 10"
                keyboardType="numeric"
            />

            <TouchableOpacity style={styles.btnSave} onPress={handleSave}>
                <Text style={styles.btnText}>Guardar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnCancel} onPress={onGoBack}>
                <Text style={styles.btnTextCancel}>Cancelar</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ProductForm;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        paddingTop: 40,
        backgroundColor: "#f5f5f5",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 24,
        textAlign: "center",
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
        color: "#333",
    },
    input: {
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#ddd",
    },
    btnSave: {
        backgroundColor: "#006b3f",
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 12,
    },
    btnCancel: {
        backgroundColor: "transparent",
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#999",
    },
    btnText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    btnTextCancel: {
        color: "#666",
        fontSize: 16,
        fontWeight: "bold",
    },
});
