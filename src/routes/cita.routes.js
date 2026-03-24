const express = require('express');
const { registrar, cancelar, actualizar } = require('../controllers/cita.controller');

const router = express.Router();

router.post('/', registrar);
router.delete('/:id', cancelar);
router.put('/:id', actualizar);

module.exports = router;