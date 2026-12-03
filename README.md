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
