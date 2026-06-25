const mongoose = require('mongoose');

const ReceitaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  ingredientes: { type: [String], required: true },
  modoPreparo: { type: String, required: true },
  tempoPreparo: { type: Number }, 
  criadoEm: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Receita', ReceitaSchema);