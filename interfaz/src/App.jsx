import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

function App() {
  //  1. ESTADOS 
  const [productos, setProductos] = useState([]); // Lista de balones
  const [carrito, setCarrito] = useState([]);     // compras de user
  const [error, setError] = useState(null);       // Mensajes de error

  useEffect(() => {
    cargarProductos();
    cargarCarrito();
  }, []);

  // 3. UNCIONES DE CONEXIÓN 

  // GET: productos
  const cargarProductos = async () => {
    try {
      const respuesta = await fetch(`${API_URL}/productos`);
      if (!respuesta.ok) throw new Error("Fallo al conectar con backend");
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar al servidor. Revisa que la carpeta 'backend' esté corriendo.");
    }
  };

  // GET: carrito
  const cargarCarrito = async () => {
    try {
      const respuesta = await fetch(`${API_URL}/carrito`);
      if (respuesta.ok) {
        const datos = await respuesta.json();
        setCarrito(datos);
      }
    } catch (err) {
      console.log("Carrito vacío o error de conexión");
    }
  };

  // POST: Agregar un producto al carrito
  const agregarAlCarrito = async (producto) => {
    try {
      const respuesta = await fetch(`${API_URL}/carrito/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _id: producto._id,
          nombre: producto.nombre,
          precio: producto.precio
        })
      });

      if (respuesta.ok) {
        const carritoActualizado = await respuesta.json();
        setCarrito(carritoActualizado); // Actualizar vista carrito
      }
    } catch (err) {
      alert("Error agregando producto");
    }
  };

  // DELETE: Eliminar producto del carrito
  const eliminarDelCarrito = async (idItemCarrito) => {
    try {
      const respuesta = await fetch(`${API_URL}/carrito/remove/${idItemCarrito}`, {
        method: 'DELETE'
      });

      if (respuesta.ok) {
        const carritoActualizado = await respuesta.json();
        setCarrito(carritoActualizado);
      }
    } catch (err) {
      alert("Error eliminando producto");
    }
  };

  // Calcular el total a pagar
  const totalPagar = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);

  // 4. INTERFAZ GRÁFICA react
  return (
    <div className="contenedor-app">
      {/* Encabezado */}
      <header className="header-tienda">
        <h1>🏀 Tienda de Balones "El Ganador"</h1>
        <div className="resumen-carrito">
          🛒 {carrito.reduce((count, item) => count + item.cantidad, 0)} artículos
        </div>
      </header>

      {/* Mensaje de error si no hay backend */}
      {error && <div className="alerta-error">{error}</div>}

      <main className="contenido-principal">
        
        {/* Columna Izquierda: Catálogo */}
        <section className="seccion-productos">
          <h2>Catálogo Deportivo</h2>
          <div className="grid-productos">
            {productos.map((prod) => (
              <div key={prod._id} className="card-producto">
                <img src={prod.imagen} alt={prod.nombre} />
                <div className="info">
                  <h3>{prod.nombre}</h3>
                  <span className="categoria">{prod.categoria}</span>
                  <p className="precio">${prod.precio.toLocaleString()}</p>
                  <button onClick={() => agregarAlCarrito(prod)}>
                    Agregar +
                  </button>
                </div>
              </div>
            ))}
          </div>
          {productos.length === 0 && !error && <p>Cargando productos...</p>}
        </section>

        {/* Columna Derecha: Carrito */}
        <aside className="seccion-carrito">
          <div className="panel-carrito">
            <h2>Tu Pedido</h2>
            
            {carrito.length === 0 ? (
              <p className="vacio">El carrito está vacío.</p>
            ) : (
              <ul className="lista-items">
                {carrito.map((item) => (
                  <li key={item._id} className="item-carrito">
                    <div className="datos-item">
                      <strong>{item.nombre}</strong>
                      <span>${item.precio.toLocaleString()} x {item.cantidad}</span>
                    </div>
                    <button 
                      className="btn-borrar" 
                      onClick={() => eliminarDelCarrito(item._id)}
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="total-carrito">
              <span>Total:</span>
              <strong>${totalPagar.toLocaleString()}</strong>
            </div>
            
            <button className="btn-pagar" disabled={carrito.length === 0}>
              Realizar Compra
            </button>
          </div>
        </aside>

      </main>
    </div>
  );
}

export default App;