import { configureStore } from "@reduxjs/toolkit";
import pokemonReducer from "../features/pokemon/pokemonSlice";
import pokemonDetailReducer from "../features/pokemon/PokemonDetailSlice";
import teamReducer from "../features/team/teamSlice";
import trainerReducer from "../features/trainer/trainerSlice";

export const store = configureStore({
  reducer: {
    pokemon: pokemonReducer,
    pokemonDetail: pokemonDetailReducer,
    team: teamReducer,
    trainer: trainerReducer,
  },
});
