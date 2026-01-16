import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutTrainer } from "../features/trainer/trainerSlice";
import { clearTeam } from "../features/team/teamSlice";

function Navbar() {
  const dispatch = useDispatch();
  const trainer = useSelector((state) => state.trainer.info);
  const teamCount = useSelector((state) => state.team.members.length);

  return (
    <header className="bg-red-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        PokéTeam
      </Link>

      <nav className="flex items-center gap-6">
        <Link to="/" className="hover:underline">
          Pokédex
        </Link>

        <Link to="/team" className="hover:underline relative">
          Mon équipe
          <span className="ml-2 bg-white text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">
            {teamCount}/6
          </span>
        </Link>

        {trainer ? (
          <div className="flex items-center gap-3 bg-white text-red-600 px-3 py-1 rounded-full">
            <span className="font-semibold">
              {trainer.firstName} {trainer.lastName}
            </span>

            <button
              onClick={() => {
                dispatch(logoutTrainer());
                dispatch(clearTeam());
              }}
              className="text-xs bg-red-600 text-white px-2 py-0.5 rounded hover:bg-red-700"
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <Link
            to="/trainer"
            className="bg-white text-red-600 px-3 py-1 rounded-full font-semibold hover:bg-gray-100"
          >
            Créer dresseur
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
