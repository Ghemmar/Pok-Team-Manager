import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPokemons,
  incrementOffset,
} from "../features/pokemon/pokemonSlice";
import PokemonCard from "./PokemonCard";
import PokeballLoader from "../components/Pokeball";

function Pokedex() {
  const dispatch = useDispatch();
  const { list, status, offset, limit } = useSelector((state) => state.pokemon);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchPokemons({ limit, offset }));
  }, [dispatch, limit, offset]);

  if (status === "loading" && list.length === 0) {
    return <PokeballLoader />;
  }

  const filteredList = list.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <input
        type="text"
        placeholder="Rechercher un Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full max-w-md mx-auto block px-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-red-500"
      />

      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filteredList.map((pokemon) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))}
      </div>

      <button
        onClick={() => dispatch(incrementOffset())}
        className="mt-8 mx-auto block bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-full transition"
      >
        Charger Plus
      </button>
    </div>
  );
}

export default Pokedex;
