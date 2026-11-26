import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './usersSlice';
import uiReducer from './uiSlice';
import { usersMiddleware } from './usersMiddleware';
import { tasksApi } from './tasksApi';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    ui: uiReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      usersMiddleware,
      tasksApi.middleware
    ),
});

let previousFavorites = store.getState().ui.favoriteUserIds;
store.subscribe(() => {
  const favorites = store.getState().ui.favoriteUserIds;

  if (favorites === previousFavorites) return;
  previousFavorites = favorites;
  try {
    localStorage.setItem(
      'favoriteUserIds',
      JSON.stringify(favorites)
    );
  } catch {}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;