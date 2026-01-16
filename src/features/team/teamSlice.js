import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  members: JSON.parse(localStorage.getItem("team")) || [],
};

const teamSlice = createSlice({
  name: "team",
  initialState,
  reducers: {
    addToTeam: (state, action) => {
      if (state.members.length >= 6) return;

      const exists = state.members.find((p) => p.name === action.payload.name);

      if (!exists) {
        state.members.push(action.payload);
        localStorage.setItem("team", JSON.stringify(state.members));
      }
    },

    removeFromTeam: (state, action) => {
      state.members = state.members.filter((p) => p.name !== action.payload);
      localStorage.setItem("team", JSON.stringify(state.members));
    },
    clearTeam: (state) => {
      state.members = [];
    },
  },
});

export const { addToTeam, removeFromTeam, clearTeam } = teamSlice.actions;
export default teamSlice.reducer;
