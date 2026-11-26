import type { Middleware, Dispatch } from '@reduxjs/toolkit';
import type { User } from '../types';
import usersReducer, { usersRequested, usersLoading, usersLoaded, usersFailed } from './usersSlice';

async function loadUsers(dispatch: Dispatch) {

  dispatch(usersLoading());
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}api/users`);
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }

    const users: User[] = await response.json();
    dispatch(usersLoaded(users));
  } catch (error) {
    dispatch(usersFailed(String(error)));
  }
}

export const usersMiddleware: Middleware<unknown, { users: ReturnType<typeof usersReducer> } > = api => next => action => {
  const result = next(action);
  if (usersRequested.match(action) && api.getState().users.status !== 'loading') {
    void loadUsers(api.dispatch);
  }

  return result;
};