# Depósito del Tenista 🎾

E-commerce de artículos de tenis (raquetas, bolsos y zapatillas) desarrollado con **React + Vite**, con catálogo dinámico en **Firebase Firestore**, autenticación de usuarios con **Firebase Authentication**, panel de administración (CRUD) y diseño responsivo con **React-Bootstrap** y **styled-components**.

## Demo

- Sitio: https://depositodeltenistareact.netlify.app/
- Repositorio: https://github.com/Karenlorena089/deposito-del-tenista

## Funcionalidades

- 🛒 Carrito de compras global con Context API (agregar, quitar, modificar cantidad, vaciar).
- 🔐 Registro / login / logout con Firebase Authentication.
- 🛡️ Rutas protegidas: `/gestion` solo es accesible para usuarios con rol `admin`.
- 📦 CRUD completo de productos contra Firestore (crear, leer, editar, eliminar) con validaciones y modal de confirmación antes de borrar.
- 🔎 Barra de búsqueda de productos en tiempo real.
- 📄 Paginación del catálogo.
- 📱 Diseño responsivo (React-Bootstrap) y componentes estilizados con styled-components.
- 🏷️ SEO básico con `<title>`/`<meta>` dinámicos vía react-helmet-async.
- ⏳ Spinners de carga y manejo de errores en las llamadas a Firestore.

## Stack

React 18 · Vite · React Router · Firebase (Auth + Firestore) · React-Bootstrap · styled-components · react-icons · react-helmet-async

## Requisitos previos

- Node.js 18 o superior
- Una cuenta de Google para crear el proyecto de Firebase

## 1. Clonar e instalar

```bash
git clone https://github.com/Karenlorena089/deposito-del-tenista.git
cd deposito-del-tenista
npm install
```

## 2. Crear y configurar el proyecto de Firebase

1. Ir a [console.firebase.google.com](https://console.firebase.google.com) → **Agregar proyecto**.
2. Dentro del proyecto: **Compilación → Authentication → Comenzar** → habilitar el proveedor **Correo electrónico/contraseña**.
3. **Compilación → Firestore Database → Crear base de datos** → modo de prueba (o configurar reglas propias).
4. En el panel principal, click en el ícono `</>` (Web) para registrar una app web y copiar el objeto `firebaseConfig` que te da Firebase.

### Crear el usuario administrador

1. En **Authentication → Users → Add user**, creá un usuario (ej. `admin@tudominio.com`).
2. Copiá su **UID**.
3. En **Firestore Database**, creá una colección llamada `usuarios`.
4. Agregá un documento cuyo **ID sea ese mismo UID**, con un único campo:
   - `rol` (string) = `admin`

Cualquier otra persona que se registre desde la app quedará automáticamente como usuario `user` (sin acceso al panel de gestión).

## 3. Variables de entorno

Copiá `.env.example` a `.env` y completá los valores con los que te dio Firebase en el paso anterior:

```bash
cp .env.example .env
```

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

El archivo `.env` no se sube a GitHub (está en `.gitignore`).

## 4. Cargar los productos base en Firestore

La primera vez que entres a `/gestion` logueada como admin y la colección `productos` esté vacía, vas a ver un botón **"Cargar productos base"**. Con un click sube los 9 productos originales de la tienda a Firestore (no hace falta cargarlos a mano uno por uno).

## 5. Correr el proyecto en desarrollo

```bash
npm run dev
```

Abrí `http://localhost:5173`.

## 6. Build de producción

```bash
npm run build
npm run preview   # para previsualizar el build localmente
```

## 7. Despliegue (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- Configurar las variables de entorno (`VITE_FIREBASE_...`) en **Site settings → Environment variables**.
- El archivo `public/_redirects` ya está incluido para que las rutas de React Router (por ejemplo `/producto/:id`) funcionen al refrescar la página.

## Estructura del proyecto

```
src/
  firebase/config.js        → inicialización de Firebase (Auth + Firestore)
  context/
    CartContext.jsx         → estado global del carrito
    AuthContext.jsx         → estado global de autenticación y rol
  components/
    Login/                  → Login.jsx y Registro.jsx
    ProtectedRoute/          → guard de rutas privadas / por rol
    Gestion/                 → panel CRUD de productos (admin)
    ItemListContainer/       → catálogo (búsqueda + paginación)
    Item/, ItemDetail/       → tarjeta y detalle de producto
    Cart/                    → carrito de compras
    layout/                  → Header, Footer, Layout
  data/productosIniciales.js → datos usados solo para la migración inicial
```

## Roles de usuario

| Rol   | Puede comprar | Ve el carrito | Accede a `/gestion` |
|-------|:--:|:--:|:--:|
| Visitante (no logueado) | ✅ | ✅ | ❌ |
| `user` (registrado) | ✅ | ✅ | ❌ |
| `admin` | ✅ | ✅ | ✅ |

## Créditos

Proyecto realizado en el marco del curso de React de **Talento Tech (Buenos Aires Ciudad)**.
