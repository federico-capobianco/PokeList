import PokemonCard from './pokemonCard';
import '../App.css';

const FavoritesList = ({ favoritos, onRemoveFromFavorites }) => {
  return (
    <div className="favorites-list">
      {favoritos.map(pokemon => (
        <div key={pokemon.id} className="favorite-item">
          <PokemonCard pokemonData={pokemon} />
          <button 
            onClick={() => onRemoveFromFavorites(pokemon.id)} 
            className="remove-button">
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};

export default FavoritesList;