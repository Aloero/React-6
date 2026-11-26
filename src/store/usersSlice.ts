import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types';

interface UsersState {
  items: User[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    usersRequested() {},
    usersLoading(state) {
      state.status = 'loading';
      state.error = null;
    },
    usersLoaded(state, action: PayloadAction<User[]>) {
      state.items = action.payload;
      state.status = 'succeeded';
    },
    usersFailed(state, action: PayloadAction<string>) {
      state.error = action.payload;
      state.status = 'failed';
    },
  },
});

export const {
  usersRequested,
  usersLoading,
  usersLoaded,
  usersFailed,
} = usersSlice.actions;

export default usersSlice.reducer;