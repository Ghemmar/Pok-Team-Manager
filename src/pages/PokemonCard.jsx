import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToTeam, removeFromTeam } from "../features/team/teamSlice";
import typeColors from "../utils/typeColors";
import PokeballLoader from "../components/Pokeball";

function PokemonCard({ pokemon }) {
  const [details, setDetails] = useState(null);
  const dispatch = useDispatch();
  const team = useSelector((state) => state.team.members);

  const inTeam = team.some((p) => p.name === pokemon.name);

  useEffect(() => {
    axios
      .get(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`)
      .then((res) => setDetails(res.data));
  }, [pokemon.name]);

  if (!details) {
    return (
      <div className="bg-white p-6 rounded-xl text-center">
        <PokeballLoader />
      </div>
    );
  }

  const pokemonForTeam = {
    id: details.id,
    name: details.name,
    image: details.sprites.other["official-artwork"].front_default,
    types: details.types,
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <Link to={`/pokemon/${pokemon.name}`}>
        <div className="bg-gray-100 p-4 flex justify-center">
          <img src={pokemonForTeam.image} alt={pokemon.name} className="w-32" />
        </div>
      </Link>

      <div className="p-4 text-center">
        <h2 className="capitalize font-bold">{pokemon.name}</h2>

        <div className="flex justify-center gap-2 mt-2">
          {pokemonForTeam.types.map((t) => (
            <span
              key={t.type.name}
              className={`text-xs px-2 py-1 rounded text-white ${
                typeColors[t.type.name]
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <button
          onClick={() =>
            inTeam
              ? dispatch(removeFromTeam(pokemon.name))
              : dispatch(addToTeam(pokemonForTeam))
          }
          className={`mt-4 px-4 py-1 rounded-full text-white ${
            inTeam ? "bg-gray-500" : "bg-red-600"
          }`}
        >
          {inTeam ? "Retirer" : "Ajouter"}
        </button>
      </div>
    </div>
  );
}

export default PokemonCard;
