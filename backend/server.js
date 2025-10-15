const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

let favoritos = [];

app.use(express.json());
app.use(cors());

app.get('/api/favorites', (req, res) => {
  res.json(favoritos);
});

app.post('/api/favorites', (req, res) => {
  const { id, name, image } = req.body;
  const isAlreadyFavorite = favoritos.some(fav => fav.id === id);
  
  if (isAlreadyFavorite) {
    return res.status(409).json({ error: 'Este Pokémon ya está en tu lista de favoritos.' });
  }

  const newPokemon = { id, name, image };
  favoritos.push(newPokemon);
  res.status(201).json(newPokemon); 
});


app.delete('/api/favorites/:id', (req, res) => {
  const pokemonId = parseInt(req.params.id);
  favoritos = favoritos.filter(fav => fav.id !== pokemonId);
  res.status(200).json({ message: 'Pokémon eliminado de favoritos' });
});

app.listen(port, () => {
  console.log(`Servidor de favoritos escuchando en http://localhost:${port}`);
});