import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Importar componete
import './index.css' // Importar estilos

// Renderizamos.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)