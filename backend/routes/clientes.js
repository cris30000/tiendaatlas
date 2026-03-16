const express = require('express');
const router = express.Router();
const Cliente = require('../models/cliente'); // CORRECTO: el modelo se llama Cliente

// Crear cliente
router.post('/', async (req, res) => {
    try {
        const nuevoCliente = new Cliente(req.body);
        const savedCliente = await nuevoCliente.save();
        res.json(savedCliente);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Obtener clientes
router.get('/', async (req, res) => {
    try {
        const clientes = await Cliente.find(); // devuelve un array
        res.json(clientes); // envía el array directamente
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;