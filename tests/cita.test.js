const request = require('supertest');
const app = require('../src/app');

describe('Citas', () => {

  it('debe registrar una cita', async () => {
    const res = await request(app).post('/api/citas').send({
      email: 'araceli@gmail.com',
      fecha: '2024-12-20',
      hora: '10:00',
      duracion: 60
    });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
  });

  it('debe fallar si hay choque de horario', async () => {
    const cita = { email: 'arleth@gmail.com', fecha: '2024-12-21', hora: '09:00', duracion: 60 };
    await request(app).post('/api/citas').send(cita);
    const res = await request(app).post('/api/citas').send(cita);
    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty('proximaFechaDisponible');
  });

  it('debe cancelar una cita', async () => {
    const created = await request(app).post('/api/citas').send({
      email: 'maria@gmail.com',
      fecha: '2024-12-22',
      hora: '11:00',
      duracion: 30
    });
    const res = await request(app).delete(`/api/citas/${created.body.id}`);
    expect(res.statusCode).toBe(200);
  });

});