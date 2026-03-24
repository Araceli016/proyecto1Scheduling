const { registrarCita, cancelarCita, actualizarCita } = require('../services/cita.service');

const registrar = (req, res) => {
  const { email, fecha, hora, duracion } = req.body;
  const resultado = registrarCita(email, fecha, hora, duracion);

  if (resultado.error) {
    return res.status(409).json({
      mensaje: 'Horario no disponible',
      proximaFechaDisponible: resultado.proximaFechaDisponible
    });
  }

  return res.status(201).json(resultado.cita);
};

const cancelar = (req, res) => {
  const id = parseInt(req.params.id);
  const resultado = cancelarCita(id);

  if (resultado.error) {
    return res.status(404).json({ mensaje: 'Cita no encontrada' });
  }

  return res.status(200).json({ mensaje: 'Cita cancelada correctamente' });
};

const actualizar = (req, res) => {
  const id = parseInt(req.params.id);
  const resultado = actualizarCita(id, req.body);

  if (resultado.error && resultado.tipo === 'notFound') {
    return res.status(404).json({ mensaje: 'Cita no encontrada' });
  }

  if (resultado.error && resultado.tipo === 'choque') {
    return res.status(409).json({ mensaje: 'Horario no disponible' });
  }

  return res.status(200).json(resultado.cita);
};

module.exports = { registrar, cancelar, actualizar };