const mongoose = require('mongoose');

const ProveedorSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefono: String,
});

module.exports = mongoose.model('proveedor', ProveedorSchema);