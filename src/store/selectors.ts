import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';

export const selectUsers = (state: RootState) => state.users.items;
export const selectUsersStatus = (state: RootState) => state.users.status;
export const selectUsersError = (state: RootState) => state.users.error;
export const selectUserById = (state: RootState, id: string) => state.users.items.find(user => user.id === id);
export const selectFavoriteIds = (state: RootState) => state.ui.favoriteUserIds;
export const selectFavoriteCount = (state: RootState) => state.ui.favoriteUserIds.length;

export const selectFavoriteUsers = createSelector( [selectUsers, selectFavoriteIds], (users, ids) => users.filter(user => ids.includes(user.id)));