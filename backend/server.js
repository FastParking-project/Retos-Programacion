// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware 
app.use(cors());
app.use(express.json());

// Conexión a BD
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB Atlas'))
    .catch(err => console.error('Error conectando a Mongo:', err));

// MODELOS 
const ProductSchema = new mongoose.Schema({
    nombre: String,
    precio: Number,
    imagen: String,
    categoria: String
});
const Producto = mongoose.model('Producto', ProductSchema);

const CarritoSchema = new mongoose.Schema({
    productoId: String,
    nombre: String,
    precio: Number,
    cantidad: Number
});
const Carrito = mongoose.model('Carrito', CarritoSchema);

// RUTAS 
// 1.  (GET /productos)
app.get('/api/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: 'Error al traer productos' });
    }
});

// 2. (POST /carrito/add)
app.post('/api/carrito/add', async (req, res) => {
    const { _id, nombre, precio } = req.body;
    try {
        // verifica si ya existe si no crea uno nuevo.
        const existe = await Carrito.findOne({ productoId: _id });
        if (existe) {
            existe.cantidad += 1;
            await existe.save();
        } else {
            await Carrito.create({ productoId: _id, nombre, precio, cantidad: 1 });
        }
        const carritoActualizado = await Carrito.find();
        res.json(carritoActualizado);
    } catch (error) {
        res.status(500).json({ error: 'No se pudo agregar al carrito' });
    }
});

// 3. (GET /carrito) 
app.get('/api/carrito', async (req, res) => {
    const items = await Carrito.find();
    res.json(items);
});

// 4. (DELETE /carrito/remove/:id)
app.delete('/api/carrito/remove/:id', async (req, res) => {
    try {
        await Carrito.findByIdAndDelete(req.params.id);
        const carritoActualizado = await Carrito.find();
        res.json(carritoActualizado);
    } catch (error) {
        res.status(500).json({ error: 'Error borrando item' });
    }
});

//  llenar  BD 
app.get('/api/seed', async (req, res) => {
    const data = [
        { nombre: "Balón Fútbol FIFA", precio: 120000, categoria: "Fútbol", imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Soccerball.svg/500px-Soccerball.svg.png" },
        { nombre: "Balón Baloncesto NBA", precio: 150000, categoria: "Baloncesto", imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Basketball.png/480px-Basketball.png" },
        { nombre: "Pelota de Tenis (Pack 3)", precio: 35000, categoria: "Tenis", imagen: "https://media.istockphoto.com/id/160289942/es/foto/aislado-amarillo-bola-de-tenis.jpg?s=612x612&w=0&k=20&c=MYjb3TN8lpzf09pERHf67vVrNhedsxXAAPvlDu6mX3o=" },
        { nombre: "Balón Voleibol Pro", precio: 90000, categoria: "Voleibol", imagen: "https://www.ecured.cu/images/c/cf/Balon-de-voleibol-8-1024x1024.jpg" }
    ];
    await Producto.deleteMany({});
    await Producto.insertMany(data);
    res.json({ msg: "Datos creados" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));