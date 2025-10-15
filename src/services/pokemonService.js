const API_URL = 'http://localhost:3001/api/favorites';

export const buscarPokemon = async (nombre) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase().trim()}`;
  const respuesta = await fetch(url);
  
  if (!respuesta.ok) {
    throw new Error('Pokémon no encontrado.');
  }
  const info = await respuesta.json();
  const response = {
    id: info.id,
    name: info.name,
    image: info.sprites.front_default,
  }
  return response;
};


export const getFavorites = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('No se pudo obtener la lista de favoritos.');
  }
  return await response.json();
};

export const addFavorite = async (pokemon) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id: pokemon.id,
      name: pokemon.name,
      image: pokemon.image,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error);
  }
  return await response.json();
};

export const removeFavorite = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('No se pudo eliminar el Pokémon de favoritos.');
  }
  return await response.json();
};