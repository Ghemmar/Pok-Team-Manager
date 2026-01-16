import { useSelector, useDispatch } from "react-redux";
import { removeFromTeam } from "../team/teamSlice";
import TrainerCard from "../trainer/TrainerCard";

function Team() {
  const dispatch = useDispatch();
  const team = useSelector((state) => state.team.members);

  const trainer = useSelector((state) => state.trainer.info);

  if (!trainer) {
    return (
      <p className="text-center mt-10 text-red-600 font-semibold">
        Crée ta carte dresseur pour accéder à ton équipe
      </p>
    );
  }

  if (team.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500">
        Aucun Pokémon dans l’équipe
      </p>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Mon Équipe Pokémon
      </h1>
      <TrainerCard />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {team.map((pokemon) => (
          <div
            key={pokemon.name}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={pokemon.image}
              alt={pokemon.name}
              className="w-24 h-24 mx-auto"
            />

            <h2 className="capitalize font-bold mt-2">{pokemon.name}</h2>

            <div className="flex justify-center gap-2 mt-2 flex-wrap">
              {pokemon.types.map((t) => (
                <span
                  key={t.type.name}
                  className="text-xs bg-gray-200 px-2 py-1 rounded-full"
                >
                  {t.type.name}
                </span>
              ))}
            </div>
            <button
              onClick={() => dispatch(removeFromTeam(pokemon.name))}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-full text-sm"
            >
              Retirer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
