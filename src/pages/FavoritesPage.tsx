import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectFavoriteUsers, selectUsersStatus, selectUsersError } from '../store/selectors';
import FavoriteButton from '../components/FavoriteButton';
import { Link } from 'react-router';
import { useEffect } from 'react';
import { usersRequested } from '../store/usersSlice';

export default function FavoritesPage() {
  const users = useAppSelector(selectFavoriteUsers);

  const dispatch = useAppDispatch();
  const status = useAppSelector(selectUsersStatus);
  const error = useAppSelector(selectUsersError);
  useEffect(() => {
    if (status === 'idle') {
      dispatch(usersRequested());
    }
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') {
    return <p>Загрузка сотрудников...</p>;
  }

  if (status === 'failed') {
    return (
      <div>
        <p>Ошибка: {error}</p>
        <button onClick={() => dispatch(usersRequested())}>
          Повторить
        </button>
      </div>
    );
  }

  return (
    <section>
      <h1>Избранные сотрудники</h1>
      {users.length === 0 ? (
        <p>В избранном пока никого нет</p>
      ) : (
        <ul>
          {users.map(user => (
            <li key={user.id}>
                <h3>
                    <Link to={`/users/${user.id}`}>
                        {user.name}
                    </Link>
                </h3>

                <p>{user.email}</p>
                <FavoriteButton userId={user.id} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}