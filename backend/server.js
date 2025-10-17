const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

const favoritesRoutes = require('./routes/favoritesRoutes');

app.use(express.json());
app.use(cors());

app.use('/api/favorites', favoritesRoutes);

app.listen(port, () => {
    console.log(`Servidor de favoritos escuchando en http://localhost:${port}`);
});