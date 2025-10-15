import { useState, useEffect } from 'react';
import './App.css';
import { buscarPokemon, getFavorites, addFavorite, removeFavorite } from './services/pokemonService';
import PokemonCard from './components/pokemonCard';
import FavoritesList from './components/favoritesList';


function App() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await getFavorites();
        setFavoritos(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFavorites();
  }, []);

  const handleSearch = async () => {
    setPokemonData(null);
    
    if (!pokemonName.trim()) {
      setError('Por favor, ingresa el nombre de un Pokémon.');
      return;
    }

    setLoading(true);
    setError(null);
    

    try {
      const data = await buscarPokemon(pokemonName);
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToFavorites = async (pokemon) => {
    try {
      await addFavorite(pokemon);
      const updatedFavorites = await getFavorites();
      setFavoritos(updatedFavorites);
      alert(`${pokemon.name} ha sido añadido a favoritos!`);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemoveFromFavorites = async (pokemonId) => {
    try {
      await removeFavorite(pokemonId);
      const updatedFavorites = await getFavorites();
      setFavoritos(updatedFavorites);
      alert('Pokémon eliminado de la lista de favoritos.');
    } catch (err) {
      alert(err.message);
    }
  };
  return (
    <div className="container">
      <h1>🔎 Buscador de Pokémon 🔎</h1>
      <div className="search-box">
        <input
          type="text"
          id="pokemon-input"
          placeholder="Ingresa el nombre de un Pokémon"
          value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)}
        />
        <button
          id="search-button"
          onClick={handleSearch}
          disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
      <div className="pokemon-card">
        {loading && <p>Cargando...</p>}
        {!loading && error && <PokemonCard pokemonData={null} error={error} />}
        {!loading && pokemonData && (
          <PokemonCard pokemonData={pokemonData} error={null}>
            <button
              onClick={() => handleAddToFavorites(pokemonData)}
              className="favorite-button">
              Añadir a favoritos
            </button>
          </PokemonCard>
        )}
      </div>

      <div className="favorites-section">
        <h2>⭐ Mis Pokémon Favoritos ⭐</h2>
        {favoritos.length > 0 ? (
          <FavoritesList favoritos={favoritos}>
            {(pokemon) => (
              <button
                onClick={() => handleRemoveFromFavorites(pokemon.id)}
                className="remove-button">
                Eliminar
              </button>
            )}
          </FavoritesList>
        ) : (
          <p>Aún no has añadido ningún Pokémon a tu lista.</p>
        )}
      </div>
    </div>
  );
}

export default App;