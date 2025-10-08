import React, { useState } from 'react';
import './App.css';

const PokemonCard = ({ pokemonData, error }) => {
  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!pokemonData) {
    return <p>Ingresa un nombre y presiona "Buscar"</p>;
  }
  
  // "desestructuración" para extraer 'name', 'id' y 'sprites' de 'pokemonData'.
  const { name, id, sprites } = pokemonData;
  const imageUrl = sprites.front_default;

  return (
    <React.Fragment>
      <img src={imageUrl} alt={name} />
      <h2>{name.toUpperCase()}</h2>
      <p>Número de Pokédex: #{id}</p>
    </React.Fragment>
  );
};

function App() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false); // 'loading' booleano que indica si la aplicación está buscando datos. El valor inicial es 'false'.
  const [error, setError] = useState(null);
  
  const handleSearch = async () => {
    if (!pokemonName.trim()) {
      setError('Por favor, ingresa el nombre de un Pokémon.');
      return;
    }
    
    setLoading(true);
    setError(null);
    setPokemonData(null);

    try {
      const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase().trim()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Pokémon no encontrado.');
      }

      const data = await response.json();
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
          onChange={(e) => setPokemonName(e.target.value)} // para actualizar el estado con el nuevo valor.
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