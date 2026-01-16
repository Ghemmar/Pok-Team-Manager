import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Pokedex from "./pages/Pokedex";
import PokemonDetail from "./pages/PokemonDetail";
import TeamPage from "./features/team/TeamPage";
import TrainerForm from "./features/trainer/TrainerForm";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Pokedex />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/trainer" element={<TrainerForm />} />
      </Routes>
    </>
  );
}

export default App;
