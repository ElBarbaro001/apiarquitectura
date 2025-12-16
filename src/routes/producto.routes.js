const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productoCtrl = require('../controllers/producto.controller');
const validarProducto = [
  body('nombre').isString().trim().notEmpty().withMessage('nombre es requerido'),
  body('precio').isFloat({ gt: 0 }).withMessage('precio debe ser un número mayor a 0'),
  body('descripcion').optional().isString().trim(),
];
router.get('/', productoCtrl.listar);
router.get('/:id', productoCtrl.obtener);
router.post('/', validarProducto, productoCtrl.crear);
router.put('/:id', validarProducto, productoCtrl.actualizar);
router.delete('/:id', productoCtrl.eliminar);
module.exports = router;