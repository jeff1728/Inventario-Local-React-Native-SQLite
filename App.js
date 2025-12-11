import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ProductList from "./screens/ProductList";
import ProductForm from "./screens/ProductForm";
import { initDB } from "./database/init";
import { useEffect, useState } from 'react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('list'); // 'list' | 'add' | 'edit'
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const initializeDB = async () => {
      try {
        await initDB();
        console.log('Base de datos inicializada correctamente');
      } catch (error) {
        console.error('Error al inicializar la base de datos:', error);
      }
    };
    initializeDB();
  }, []);

  const renderScreen = () => {
    if (currentScreen === 'add' || currentScreen === 'edit') {
      return (
        <ProductForm
          product={editingProduct}
          onGoBack={() => {
            setCurrentScreen('list');
            setEditingProduct(null);
          }}
          onProductAdded={() => {
            setCurrentScreen('list');
            setEditingProduct(null);
          }}
        />
      );
    }
    return (
      <ProductList
        onAddPress={() => {
          setEditingProduct(null);
          setCurrentScreen('add');
        }}
        onEditPress={(product) => {
          setEditingProduct(product);
          setCurrentScreen('edit');
        }}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderScreen()}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});