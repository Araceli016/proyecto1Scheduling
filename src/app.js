const express = require('express');
const citaRoutes = require('./routes/cita.routes');

const app = express();

app.use(express.json());
app.use('/api/citas', citaRoutes);

module.exports = app;