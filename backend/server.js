const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const app = express();
const port = 3001;
const db = new Database('favoritos.sqlite');

app.use(express.json());
app.use(cors());

db.prepare(`
  CREATE TABLE IF NOT EXISTS favoritos (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    image TEXT NOT NULL
  )
`).run();

app.get('/api/favorites', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM favoritos');
    const favoritos = stmt.all();
    res.json(favoritos);
  } catch (error) {
    res.status(500).json({ error: 'No se pudo obtener la lista de favoritos.' });
  }
});

app.post('/api/favorites', (req, res) => {
  const { id, name, image } = req.body;

  try {
    const existingPokemon = db.prepare('SELECT * FROM favoritos WHERE id = ?').get(id);
    if (existingPokemon) {
      return res.status(409).json({ error: 'Este Pokémon ya está en tu lista de favoritos.' });
    }

    const stmt = db.prepare('INSERT INTO favoritos (id, name, image) VALUES (?, ?, ?)');
    stmt.run(id, name, image);
    
    res.status(201).json({ id, name, image }); 
  } catch (error) {
    res.status(500).json({ error: 'Error al añadir el Pokémon a favoritos.' });
  }
});


app.delete('/api/favorites/:id', (req, res) => {
  const pokemonId = parseInt(req.params.id);

  try {
    const stmt = db.prepare('DELETE FROM favoritos WHERE id = ?');
    const info = stmt.run(pokemonId);

    if (info.changes === 0) {
      return res.status(404).json({ error: 'Pokémon no encontrado.' });
    }

    res.status(200).json({ message: 'Pokémon eliminado de favoritos.' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el Pokémon de favoritos.' });
  }
});

app.listen(port, () => {
  console.log(`Servidor de favoritos escuchando en http://localhost:${port}`);
});