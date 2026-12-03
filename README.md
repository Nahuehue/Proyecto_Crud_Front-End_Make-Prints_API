# MAKE PRINTS

**Tienda virtual de figuras, réplicas y accesorios impresos en 3D.**

Make Prints es una aplicación web desarrollada con React y Firebase que permite visualizar productos, consultar sus detalles y administrarlos mediante un panel privado.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS
- Firebase Authentication
- Cloud Firestore
- React Router
- Context API

## Funcionalidades

### Tienda
- Visualización del catálogo de productos.
- Consulta del detalle individual de cada producto.
- Carrito de compras.
- Modificación de cantidades y eliminación de productos.
- Persistencia del carrito mediante LocalStorage.
- Actualización del catálogo en tiempo real.

### Administración
- Inicio de sesión de administrador.
- Acceso protegido al panel administrativo.
- Creación de productos.
- Edición de productos existentes.
- Eliminación de productos.
- Gestión de productos mediante Firebase Firestore.

## Estructura del proyecto

```text
src/
├── assets/
├── components/
├── context/
├── firebase/
├── layouts/
├── pages/
├── services/
├── App.jsx
├── App.css
└── main.jsx
```

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/Nahuehue/Proyecto_Crud_Front-End_Make-Prints_API.git
```

2. Ingresar a la carpeta:

```bash
cd Proyecto_Crud_Front-End_Make-Prints_API
```

3. Instalar dependencias:

```bash
npm install
```

4. Configurar las credenciales de Firebase según la configuración del proyecto.

5. Ejecutar la aplicación:

```bash
npm run dev
```

## Demo

https://makeprints.vercel.app/

## Autor

Proyecto académico desarrollado como parte de la formación en desarrollo web.

## Capturas de pantalla

### Página principal

<img width="1879" height="772" alt="image" src="https://github.com/user-attachments/assets/ae03c301-eeff-44a0-bba0-6143ef628953" />

### Catálogo de productos

<img width="1579" height="880" alt="image" src="https://github.com/user-attachments/assets/9b050bb5-79a8-430a-852d-9cab50916a78" />

### Detalle del producto

<img width="1897" height="932" alt="image" src="https://github.com/user-attachments/assets/e16ba40b-5b4d-4e1d-868d-9bdb62b81f3b" />

### Carrito de compras
<img width="1897" height="924" alt="image" src="https://github.com/user-attachments/assets/037774fd-7959-420d-a0f7-8ec7eeca8c32" />

### Inicio de sesión
<img width="1903" height="943" alt="image" src="https://github.com/user-attachments/assets/a3e59f14-c16b-4260-8ff5-742e1a83cef7" />

### Panel de administración
El acceso al panel administrativo requiere autenticación.
Las operaciones de escritura están restringidas al usuario administrador mediante las reglas de seguridad de Firestore.

<img width="1899" height="938" alt="image" src="https://github.com/user-attachments/assets/6d8e179d-fec2-474c-8c5c-b38086aa49a6" />

<img width="1900" height="933" alt="image" src="https://github.com/user-attachments/assets/1a8e4c4d-fbb2-4003-afdb-87933d9553a7" />



