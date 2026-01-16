import axios from "axios";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const fetchPokemonsApi = async (limit, offset) => {
  const response = await axios.get(
    `${API_URL}?limit=${limit}&offset=${offset}`
  );
  return response.data;
};

export const fetchPokemonDetailApi = async (name) => {
  const response = await axios.get(`${API_URL}/${name}`);
  return response.data;
};
