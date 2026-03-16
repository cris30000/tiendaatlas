const express = require('express');
const router = express.Router();
const Proveedor = require('../models/proveedor');

// Crear PROVEEDOR
router.post('/', async (req, res) => {
    try {
        const nuevoProveedor = new Proveedor(req.body);
        const savedProveedor = await nuevoProveedor.save();
        res.json(savedProveedor);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Obtener PROVEEDOR
router.get('/', async (req, res) => {
    try {
        const proveedores = await Proveedor.find();
        res.json(proveedores);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;