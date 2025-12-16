const { validationResult } = require('express-validator');
const Producto = require('../models/producto.model');
exports.listar = async (req, res, next) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (err) {
    next(err);
  }
};
exports.obtener = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(producto);
  } catch (err) {
    next(err);
  }
};
exports.crear = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { nombre, descripcion, precio } = req.body;
    const producto = await Producto.create({ nombre, descripcion, precio });
    res.status(201).json(producto);
  } catch (err) {
    next(err);
  }
};
exports.actualizar = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { id } = req.params;
    const producto = await Producto.findByPk(id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });
    const { nombre, descripcion, precio } = req.body;
    await producto.update({ nombre, descripcion, precio });
    res.json(producto);
  } catch (err) {
    next(err);
  }
};
exports.eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });

    await producto.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};