import React from 'react';
import '../App.css';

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
      <button className="favorite-button">Añadir a favoritos</button>
    </React.Fragment>
  );
};

export default PokemonCard;