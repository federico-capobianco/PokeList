import { useState } from 'react';
import './App.css';
import { buscarPokemon } from './services/pokemonService';
import PokemonCard from './components/pokemonCard';

function App() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false); // 'loading' booleano que indica si la aplicación está buscando datos. Inicialmente es 'false'.
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!pokemonName.trim()) {
      setError('Por favor, ingresa el nombre de un Pokémon.');
      return;
    }

    // Inicia el estado de carga y limpia cualquier error o dato anterior.
    setLoading(true);
    setError(null);
    setPokemonData(null);

    try {
      const data = await buscarPokemon(pokemonName);
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // Para que si o si deje de buscar y vuelva todo a su estado normal.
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
        {loading ? <p>Cargando...</p> : <PokemonCard pokemonData={pokemonData} error={error} />}
      </div>
    </div>
  );
}

export default App;