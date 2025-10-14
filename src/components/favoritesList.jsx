import PokemonCard from './pokemonCard';
import '../App.css';

const FavoritesList = ({ favoritos, children }) => {
  return (
    <div className="favorites-list">
      {favoritos.map(pokemon => (
        <div key={pokemon.id} className="favorite-item">
          <PokemonCard pokemonData={pokemon} />
          {children(pokemon)}
        </div>
      ))}
    </div>
  );
};

export default FavoritesList;
