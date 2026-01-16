import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchPokemonDetail } from "../features/pokemon/PokemonDetailSlice";
import typeColors from "../utils/typeColors";
import PokeballLoader from "../components/Pokeball";

function PokemonDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const pokemonDetail = useSelector((state) => state.pokemonDetail);
  if (!pokemonDetail) return null;

  const { data, status } = pokemonDetail;

  useEffect(() => {
    dispatch(fetchPokemonDetail(name));
  }, [dispatch, name]);

  if (status === "loading") {
    return (
      <p className="text-center mt-10">
        <PokeballLoader />
      </p>
    );
  }

  if (!data) return null;

  const id = data.id;
  const weightKg = (data.weight / 10).toFixed(1);
  const heightM = (data.height / 10).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate(`/pokemon/${id - 1}`)}
          disabled={id === 1}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 disabled:opacity-50"
        >
          #{String(id - 1).padStart(3, "0")}
        </button>

        <Link to="/" className="text-blue-600 font-semibold">
          Retour Pokédex
        </Link>

        <button
          onClick={() => navigate(`/pokemon/${id + 1}`)}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          #{String(id + 1).padStart(3, "0")}
        </button>
      </div>

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-6 text-center">
        <img
          src={data.sprites.other["official-artwork"].front_default}
          alt={data.name}
          className="w-64 mx-auto"
        />

        <p>#{String(id).padStart(3, "0")}</p>

        <h1 className="text-3xl font-bold capitalize">{data.name}</h1>

        <div className="flex justify-center gap-3 mt-4 flex-wrap">
          {data.types.map((t) => (
            <span
              key={t.type.name}
              className={`px-4 py-1 rounded-full text-white text-sm font-semibold ${
                typeColors[t.type.name]
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-100 rounded p-3">
            <p className="text-gray-500">Poids</p>
            <p className="font-bold">{weightKg} kg</p>
          </div>

          <div className="bg-gray-100 rounded p-3">
            <p className="text-gray-500">Taille</p>
            <p className="font-bold">{heightM} m</p>
          </div>
        </div>

        <div className="mt-8 text-left">
          <h2 className="font-bold text-lg mb-4 text-center">Statistiques</h2>

          {data.stats.map((stat) => (
            <div key={stat.stat.name} className="mb-3">
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize">
                  {stat.stat.name.replace("-", " ")}
                </span>
                <span className="font-bold">{stat.base_stat}</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="h-3 rounded-full bg-green-500"
                  style={{
                    width: `${Math.min(stat.base_stat, 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PokemonDetail;
