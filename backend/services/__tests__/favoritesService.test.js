const dbAllMock = jest.fn();

jest.mock('sqlite3', () => ({
  verbose: () => ({
    Database: jest.fn(() => ({
      run: jest.fn(), 
      serialize: (callback) => callback(),
    })),
  }),
}));

const favoritesService = require('../favoritesService');

favoritesService.db.all = dbAllMock;
favoritesService.db.run = jest.fn((sql, params, callback) => {
    
    if (sql.includes('INSERT')) {
        // ID 1: Simulación de éxito
        if (params[0] === 1) { 
            return callback.call({ lastID: 1 });
        }
        // ID 99: Simulación de error de restricción (Pokémon duplicado)
        if (params[0] === 99) {
             return callback(new Error('UNIQUE constraint failed')); 
        }
    }

    if (sql.includes('DELETE')) {
        // ID 1: Simulación de éxito
        if (params === 1) { 
            return callback.call({ changes: 1 });
        }
        // ID 0: Simulación de no encontrado
        if (params === 0) { 
            return callback.call({ changes: 0 });
        }
    }
    return callback(null); 
});


// ------------------ TESTS ------------------
describe('favoritesService', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    // Lista de favoritos
    test('getFavorites debe devolver una lista vacía de la base de datos', async () => {
        dbAllMock.mockImplementationOnce((sql, callback) => {
            callback(null, []); 
        });

        const favorites = await favoritesService.getFavorites();
        
        expect(favorites).toEqual([]);
        expect(dbAllMock).toHaveBeenCalledWith("SELECT * FROM favoritos", expect.any(Function));
    });

    // Agregar un nuevo Pokémon con éxito
    test('addFavorite debe insertar un nuevo Pokémon en la base de datos y devolver su ID', async () => {
        const newPokemon = { id: 1, name: 'bulbasaur', image: 'url/bulbasaur.png' };

        const result = await favoritesService.addFavorite(newPokemon);
        
        expect(favoritesService.db.run).toHaveBeenCalledWith(
            "INSERT INTO favoritos (id, name, image) VALUES (?, ?, ?)",
            [1, 'bulbasaur', 'url/bulbasaur.png'],
            expect.any(Function)
        );
        expect(result).toEqual({ id: 1 });
    });

    // Error al agregar un Pokémon duplicado
    test('addFavorite debe lanzar error si el Pokémon ya está en la lista (duplicado)', async () => {
        const duplicatePokemon = { id: 99, name: 'pikachu', image: 'url/pikachu.png' };

        await expect(favoritesService.addFavorite(duplicatePokemon)).rejects.toThrow(
            'Este Pokémon ya está en tu lista de favoritos.'
        );
    });

    // Eliminar un Pokémon con éxito
    test('removeFavorite debe eliminar un Pokémon y devolver el número de cambios', async () => {
        const pokemonIdToRemove = 1; 

        const result = await favoritesService.removeFavorite(pokemonIdToRemove);
        
        expect(favoritesService.db.run).toHaveBeenCalledWith(
            "DELETE FROM favoritos WHERE id = ?",
            pokemonIdToRemove,
            expect.any(Function)
        );
        expect(result).toEqual({ changes: 1 });
    });

    //  Error al intentar eliminar un Pokémon que no existe
    test('removeFavorite debe lanzar error si el Pokémon no es encontrado para eliminar', async () => {
        const nonExistentPokemonId = 0; 

        await expect(favoritesService.removeFavorite(nonExistentPokemonId)).rejects.toThrow(
            'No se pudo encontrar el Pokémon para eliminar.'
        );
    });

});