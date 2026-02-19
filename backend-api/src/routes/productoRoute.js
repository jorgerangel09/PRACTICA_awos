const express = require('express');
const { poblarProductos, poblarTablas, buscarProductos, buscarCategorias, getProductos } = require('../controllers/externalController');
const router = express.Router();

router.post('/poblar', poblarTablas);

router.get('/productos/search', buscarProductos);
router.get('/categoria/:termino', buscarCategorias);

router.get('/productos', getProductos);

module.exports = router;