const express = require('express');
const router = express.Router();
const Producto = require('../models/producto');

// Crear producto
router.post('/', async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body);
        const savedProducto = await nuevoProducto.save();
        res.json(savedProducto);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Obtener productos
router.get('/', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;