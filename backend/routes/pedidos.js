const express = require('express');
const router = express.Router();
const Pedido = require('../models/pedido');

// Crear pedido
router.post('/', async (req, res) => {
  try {
    const nuevoPedido = new Pedido(req.body);
    const savedPedido = await nuevoPedido.save();
    // Para que traiga datos de cliente en frontend
    await savedPedido.populate('cliente');
    res.json(savedPedido);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Obtener pedidos
router.get('/', async (req, res) => {
  try {
    const pedidos = await Pedido.find().populate('cliente').populate('productos.producto');
    res.json(pedidos);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;