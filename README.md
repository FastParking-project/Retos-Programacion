# 🏆 Tienda Deportiva CodeBridge (Reto FullStack)

Este repositorio contiene la solución al **Reto #4 (Nivel Intermedio): Tienda Lite con Carrito de Compras**, desarrollado para la Hackathon CodeBridge.

El proyecto es una aplicación web Fullstack que simula un e-commerce de artículos deportivos, permitiendo ver un catálogo, agregar productos al carrito, gestionar cantidades y calcular totales, con persistencia de datos en la nube.

---

## 🚀 Tecnologías Utilizadas (MERN Stack)

*   **Frontend:** React.js + Vite (JavaScript)
*   **Backend:** Node.js + Express
*   **Base de Datos:** MongoDB Atlas (NoSQL en la nube)
*   **Estilos:** CSS3 (Diseño Responsivo y limpio)

---

## 📋 Funcionalidades

1.  **Catálogo Dinámico:** Carga de productos desde MongoDB.
2.  **Carrito Inteligente:**
    *   Agregar productos (suma cantidad si ya existe).
    *   Eliminar ítems individuales.
    *   Cálculo automático del total a pagar.
3.  **Persistencia:** El carrito no se pierde al recargar la página (se guarda en BD).
4.  **Seed de Datos:** Endpoint para restaurar el catálogo inicial si la BD está vacía.

---

## 🛠️ Instalación y Ejecución (Paso a Paso)

Sigue estos pasos para ejecutar el proyecto en tu computador local.

### 1. Clonar el repositorio
Abre tu terminal y ejecuta:

```bash
git clone https://github.com/FastParking-project/Retos-Programacion.git
cd Retos-Programacion
```

### 2. Configurar el Backend

El backend necesita las dependencias y la conexión a la base de datos.

```bash
cd backend
npm install
```

### 3. Configurar el Frontend (Interfaz)

Abre una **nueva terminal**, ve a la carpeta de la interfaz e instala las librerías:

```bash
cd interfaz
npm install
```

---

## ▶️ Cómo Ejecutar el Proyecto

Necesitas tener **dos terminales abiertas** simultáneamente:

**Terminal 1: Servidor (Backend)**
```bash
cd backend
node server.js
```
*Debe decir: "Servidor corriendo en puerto 5000" y "Conectado a MongoDB Atlas".*

**Terminal 2: Cliente (Frontend)**
```bash
cd interfaz
npm run dev
```
*Haz Ctrl + Click en el link que aparece (ej: http://localhost:5173) para abrir la tienda.*

---

## 🆘 Solución de Problemas Comunes

**1. La página carga pero no se ven los productos.**
Es probable que tu base de datos esté vacía.
*   Asegúrate de que el backend esté corriendo.
*   Abre tu navegador y ve a: `http://localhost:5000/api/seed`
*   Verás un mensaje `{"msg": "Datos creados"}`.
*   Recarga la página de la tienda.

**2. Las imágenes no cargan.**
El proyecto usa imágenes de Wikimedia Commons. Si no cargan, revisa tu conexión a internet, ya que no están guardadas localmente.

---

## 📂 Estructura del Proyecto

```
/
├── backend/           # Servidor API (Node/Express)
│   ├── server.js      # Lógica principal y rutas
│   ├── .env           # (Debes crearlo tú) Credenciales
│   └── package.json
│
├── interfaz/          # Cliente Web (React/Vite)
│   ├── src/
│   │   ├── App.jsx    # Lógica de la tienda
│   │   ├── main.jsx   # Punto de entrada
│   │   └── index.css  # Estilos
│   └── package.json
│
└── README.md          # Esta documentación
```

---

**Evento:** Hackathon CodeBridge

NASLY TRUJILLO

