import React from 'react';
import '../App.css';

const PokemonCard = ({ pokemonData, error, children }) => {
  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!pokemonData) {
    return <p>Ingresa un nombre y presiona "Buscar"</p>;
  }

  const { name, id, image } = pokemonData;

  return (
    <div>
      <img src={image} alt={name} />
      <h2>{name.toUpperCase()}</h2>
      <p>Número de Pokédex: #{id}</p>
      <div>
        {children}
      </div>
    </div>
  );
};
export default PokemonCard;