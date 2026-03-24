const citas = [];
let contadorId = 1;

const hayChoque = (fecha, hora, duracion, excludeId = null) => {
  const inicioNueva = new Date(`${fecha}T${hora}`);
  const finNueva = new Date(inicioNueva.getTime() + duracion * 60000);

  return citas.some((cita) => {
    if (cita.id === excludeId) return false;
    if (cita.fecha !== fecha) return false;

    const inicioCita = new Date(`${cita.fecha}T${cita.hora}`);
    const finCita = new Date(inicioCita.getTime() + cita.duracion * 60000);

    return inicioNueva < finCita && finNueva > inicioCita;
  });
};

const proximaDisponible = (fecha, hora, duracion) => {
  let fechaIntento = new Date(`${fecha}T${hora}`);

  for (let i = 0; i < 30; i++) {
    fechaIntento.setDate(fechaIntento.getDate() + 1);
    const fechaStr = fechaIntento.toISOString().split('T')[0];
    if (!hayChoque(fechaStr, hora, duracion)) {
      return { fecha: fechaStr, hora };
    }
  }
  return null;
};

const registrarCita = (email, fecha, hora, duracion) => {
  if (hayChoque(fecha, hora, duracion)) {
    return { error: true, proximaFechaDisponible: proximaDisponible(fecha, hora, duracion) };
  }
  const cita = { id: contadorId++, email, fecha, hora, duracion };
  citas.push(cita);
  return { error: false, cita };
};

const cancelarCita = (id) => {
  const index = citas.findIndex((c) => c.id === id);
  if (index === -1) return { error: true };
  citas.splice(index, 1);
  return { error: false };
};

const actualizarCita = (id, datos) => {
  const cita = citas.find((c) => c.id === id);
  if (!cita) return { error: true, tipo: 'notFound' };

  const nuevaHora = datos.hora || cita.hora;
  const nuevaDuracion = datos.duracion || cita.duracion;
  const nuevaFecha = datos.fecha || cita.fecha;

  if (hayChoque(nuevaFecha, nuevaHora, nuevaDuracion, id)) {
    return { error: true, tipo: 'choque' };
  }

  cita.hora = nuevaHora;
  cita.duracion = nuevaDuracion;
  cita.fecha = nuevaFecha;

  return { error: false, cita };
};

module.exports = { registrarCita, cancelarCita, actualizarCita };