require('dotenv').config();
const express = require('express');
const cors = require('cors');

const centroRoutes = require('./src/routes/centroRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/centros', centroRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
