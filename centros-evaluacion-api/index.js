require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/centros', require('./src/routes/centroRoutes'));
app.use('/api/departamentos', require('./src/routes/departamentoRoutes'));
app.use('/api/municipios', require('./src/routes/municipioRoutes'));
app.use('/api/escuelas', require('./src/routes/escuelaRoutes'));
app.use('/api/ubicaciones', require('./src/routes/ubicacionRoutes'));
app.use('/api/registros', require('./src/routes/registroRoutes'));
app.use('/api/correlativos', require('./src/routes/correlativoRoutes'));
app.use('/api/examenes', require('./src/routes/examenRoutes'));
app.use('/api/preguntas', require('./src/routes/preguntaTeoricaRoutes'));
app.use('/api/preguntas-practico', require('./src/routes/instruccionPracticaRoutes'));
app.use('/api/respuestas', require('./src/routes/respuestaUsuarioRoutes'));
app.use('/api/respuestas-practico', require('./src/routes/respuestaPracticoUsuarioRoutes'));
app.use('/api/estadisticas', require('./src/routes/estadisticasRoutes'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
