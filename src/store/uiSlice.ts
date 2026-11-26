import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  favoriteUserIds: string[];
}

function loadFavorites(): string[] {
  try {
    const saved = localStorage.getItem('favoriteUserIds');

    if (!saved) return [];

    const ids: unknown = JSON.parse(saved);

    if (!Array.isArray(ids)) return [];

    return [...new Set(
      ids.filter((id): id is string => typeof id === 'string')
    )];
  } catch {
    return [];
  }
}

const initialState: UiState = {
  favoriteUserIds: loadFavorites(),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.favoriteUserIds.includes(id)) {
        state.favoriteUserIds = state.favoriteUserIds.filter(userId => userId !== id);
      } else {
        state.favoriteUserIds.push(id);
      }
    },
  },
});

export const { toggleFavorite } = uiSlice.actions;
export default uiSlice.reducer;