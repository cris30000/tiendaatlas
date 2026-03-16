const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'cliente', required: true },
    productos: [
        {
            producto: { type: mongoose.Schema.Types.ObjectId, ref: 'producto' },
            cantidad: { type: Number, default: 1 }
        }
    ],
    fecha: { type: Date, default: Date.now },
    estado: { type: String, default: 'Pendiente' }
});

module.exports = mongoose.model('pedido', PedidoSchema);