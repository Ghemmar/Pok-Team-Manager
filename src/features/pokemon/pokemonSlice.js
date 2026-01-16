import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPokemonsApi } from "./PokemonService";

export const fetchPokemons = createAsyncThunk(
  "pokemon/fetchPokemons",
  async ({ limit, offset }) => {
    const data = await fetchPokemonsApi(limit, offset);
    return data.results;
  }
);

const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    list: [],
    status: "idle",
    offset: 0,
    limit: 15,
  },
  reducers: {
    incrementOffset: (state) => {
      state.offset += state.limit;
    },
    resetPokemon: (state) => {
      state.list = [];
      state.offset = 0;
      state.status = "idle";
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPokemons.fulfilled, (state, action) => {
        state.status = "succeeded";

        const newPokemons = action.payload.filter(
          (pokemon) => !state.list.some((p) => p.name === pokemon.name)
        );

        state.list = [...state.list, ...newPokemons];
      })
      .addCase(fetchPokemons.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { incrementOffset, resetPokemon, setLimit } = pokemonSlice.actions;

export default pokemonSlice.reducer;
