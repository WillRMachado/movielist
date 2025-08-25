import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FavoritesState {
  shows: number[]; // Array of show IDs that are favorited
}

const initialState: FavoritesState = {
  shows: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<number>) => {
      if (!state.shows.includes(action.payload)) {
        state.shows.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.shows = state.shows.filter(id => id !== action.payload);
    },
    toggleFavorite: (state, action: PayloadAction<number>) => {
      const index = state.shows.indexOf(action.payload);
      if (index >= 0) {
        state.shows.splice(index, 1);
      } else {
        state.shows.push(action.payload);
      }
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
