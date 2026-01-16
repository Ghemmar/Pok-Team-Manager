import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  info: JSON.parse(localStorage.getItem("trainer")) || null,
};

const trainerSlice = createSlice({
  name: "trainer",
  initialState,
  reducers: {
    setTrainer: (state, action) => {
      state.info = action.payload;
      localStorage.setItem("trainer", JSON.stringify(action.payload));
    },
    logoutTrainer: (state) => {
      state.info = null;
      localStorage.removeItem("trainer");
    },
  },
});

export const { setTrainer, logoutTrainer } = trainerSlice.actions;
export default trainerSlice.reducer;
