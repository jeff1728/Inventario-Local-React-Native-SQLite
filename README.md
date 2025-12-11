# Documentación del Proyecto de Inventario

Este proyecto es una aplicación móvil desarrollada con **React Native** y **Expo** para la gestión de un inventario local utilizando **SQLite**.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

*   **`database/`**: Contiene la configuración e inicialización de la base de datos.
    *   `db.js`: Configura la conexión con SQLite.
    *   `init.js`: Inicializa la tabla `productos` e inserta datos de prueba si la tabla está vacía.
*   **`screens/`**: Contiene las pantallas de la interfaz de usuario.
    *   `ProductList.js`: Muestra la lista de productos y botones de acción (Editar, Eliminar).
    *   `ProductForm.js`: Formulario reutilizable para agregar nuevos productos o editar existentes.
*   **`services/`**: Capa de lógica de negocio para interactuar con la base de datos.
    *   `ProductService.js`: Contiene funciones CRUD.
*   **`App.js`**: Punto de entrada de la aplicación, maneja la navegación básica mediante estado.

---

## Base de Datos

La aplicación utiliza una base de datos SQLite local llamada `tienda.db` (o similar, definido en `db.js`).

### Tabla: `productos`

| Columna       | Tipo    | Descripción                                      |
| :------------ | :------ | :----------------------------------------------- |
| `id`          | INTEGER | Clave primaria autoincremental.                  |
| `nombre`      | TEXT    | Nombre del producto.                             |
| `categoria`   | TEXT    | Categoría a la que pertenece (Ej: Electrónica).  |
| `cantidad`    | INTEGER | Stock disponible.                                |
| `fechaRegistro`| TEXT    | Fecha de registro en formato `YYYY-MM-DD`.       |

---

## Lógica y Funciones Principales

### Servicios (`services/ProductService.js`)

Se encargan de las consultas SQL directas:

1.  **`getAllProducts()`**: 
    *   Retorna todos los registros de la tabla `productos`.
2.  **`insertProduct(nombre, categoria, cantidad)`**:
    *   Inserta un nuevo registro.
    *   Genera automáticamente la `fechaRegistro` actual.
3.  **`deleteProduct(id)`**:
    *   Elimina un registro basado en su `id`.
4.  **`updateProduct(id, nombre, categoria, cantidad)`**:
    *   Actualiza los datos de un registro existente.

### Pantallas (`screens/`)

#### 1. `ProductList.js`
*   **Función**: Muestra el inventario.
*   **Lógica**:
    *   Carga los productos al montar el componente usando `useEffect`.
    *   Utiliza `FlatList` para renderizar cada ítem.
    *   **Eliminar**: Llama a `handleDelete`, muestra una alerta de confirmación y luego ejecuta `deleteProduct`.
    *   **Editar**: Llama a la propiedad `onEditPress` pasando el objeto producto seleccionado.
    *   **Agregar**: Botón flotante o en la barra inferior que llama a `onAddPress`.

#### 2. `ProductForm.js`
*   **Función**: Formulario para crear o editar.
*   **Lógica**:
    *   Recibe una prop `product`.
    *   **Modo Edición**: Si `product` existe, pre-llena los campos (`nombre`, `categoria`, `cantidad`) con sus datos.
    *   **Modo Creación**: Si `product` es `null`, los campos inician vacíos.
    *   **Guardado**: Al presionar "Guardar":
        *   Si es edición: Llama a `updateProduct`.
        *   Si es nuevo: Llama a `insertProduct`.
    *   Valida que los campos no estén vacíos antes de guardar.

---

## Variables y Estado Global (`App.js`)

La navegación no usa una librería de enrutamiento compleja (como React Navigation) para este ejemplo, sino que se gestiona mediante un **Renderizado Condicional** en `App.js`.

*   **`currentScreen`** (Estado): Determina qué pantalla mostrar.
    *   Valores: `'list'`, `'add'`, `'edit'`.
*   **`editingProduct`** (Estado): Almacena el objeto del producto que se va a editar.
    *   Si es `null`, se asume que se está agregando uno nuevo.
    *   Si tiene datos, `ProductForm` entra en "Modo Edición".

### Flujo de Actualización

1.  Usuario presiona "Editar" en `ProductList`.
2.  `ProductList` ejecuta `onEditPress(producto)`.
3.  `App.js` recibe el evento, guarda el producto en `editingProduct` y cambia `currentScreen` a `'edit'`.
4.  `ProductForm` se renderiza con los datos del producto.
5.  Al guardar, se limpia el estado `editingProduct` y se regresa a la lista.
