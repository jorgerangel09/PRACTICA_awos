const express = require('express');
const { poblarProductos, poblarTablas, buscarProductos, buscarCategorias, getProductos, crearProducto } = require('../controllers/externalController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

router.post('/poblar', poblarTablas);

router.get('/productos/search', buscarProductos);
router.get('/categoria/:termino', buscarCategorias);

router.get('/productos', getProductos);

router.post('/', authMiddleware, crearProducto);

module.exports = router;