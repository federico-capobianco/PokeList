const favoritesService = require('../services/favoritesService');

const getFavorites = async (req, res) => {
    try {
        const favorites = await favoritesService.getFavorites();
        res.json(favorites);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener los favoritos.' });
    }
};

const addFavorite = async (req, res) => {
    try {
        const { id, name, image } = req.body;
        if (!id || !name || !image) {
            return res.status(400).json({ error: 'Faltan datos para agregar el Pokémon.' });
        }
        const newPokemon = { id, name, image };
        await favoritesService.addFavorite(newPokemon);
        res.status(201).json(newPokemon);
    } catch (error) {
        res.status(409).json({ error: error.message });
    }
};

const removeFavorite = async (req, res) => {
    try {
        const pokemonId = parseInt(req.params.id);
        await favoritesService.removeFavorite(pokemonId);
        res.status(200).json({ message: 'Pokémon eliminado de favoritos' });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

module.exports = {
    getFavorites,
    addFavorite,
    removeFavorite,
};