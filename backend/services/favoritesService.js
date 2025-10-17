const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./favorites.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Conectado a la base de datos de favoritos.');
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS favoritos (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            image TEXT
        )
    `);
});

const getFavorites = () => {
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM favoritos", (err, rows) => {
            if (err) {
                reject(err);
            }
            resolve(rows);
        });
    });
};

const addFavorite = (pokemon) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO favoritos (id, name, image) VALUES (?, ?, ?)";
        db.run(sql, [pokemon.id, pokemon.name, pokemon.image], function (err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return reject(new Error('Este Pokémon ya está en tu lista de favoritos.'));
                }
                return reject(err);
            }
            resolve({ id: this.lastID });
        });
    });
};

const removeFavorite = (pokemonId) => {
    return new Promise((resolve, reject) => {
        const sql = "DELETE FROM favoritos WHERE id = ?";
        db.run(sql, pokemonId, function (err) {
            if (err) {
                return reject(err);
            }
            if (this.changes === 0) {
                return reject(new Error('No se pudo encontrar el Pokémon para eliminar.'));
            }
            resolve({ changes: this.changes });
        });
    });
};

module.exports = {
    getFavorites,
    addFavorite,
    removeFavorite,
    db
};