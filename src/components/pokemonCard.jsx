import React from 'react';
import '../App.css';

const PokemonCard = ({ pokemonData, error, children }) => {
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
    <div>
      <img src={imageUrl} alt={name} />
      <h2>{name.toUpperCase()}</h2>
      <p>Número de Pokédex: #{id}</p>
<div>
  {children}
</div>
    </div>
  );
};

export default PokemonCard;