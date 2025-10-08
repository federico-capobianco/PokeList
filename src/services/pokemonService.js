export const buscarPokemon = async (nombre) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase().trim()}`;
  const respuesta = await fetch(url);
  
  if (!respuesta.ok) {
    throw new Error('Pokémon no encontrado.');
  }
  const info = await respuesta.json();
  return info;
};