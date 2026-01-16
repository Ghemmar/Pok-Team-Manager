import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPokemonDetailApi } from "./PokemonService";

export const fetchPokemonDetail = createAsyncThunk(
  "pokemonDetail/fetch",
  async (name) => {
    return await fetchPokemonDetailApi(name);
  }
);

const pokemonDetailSlice = createSlice({
  name: "pokemonDetail",
  initialState: {
    data: null,
    status: "idle",
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemonDetail.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPokemonDetail.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchPokemonDetail.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default pokemonDetailSlice.reducer;
