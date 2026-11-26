import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { usersRequested } from '../store/usersSlice';
import { selectUsers, selectUsersStatus, selectUsersError } from '../store/selectors';
import FavoriteButton from '../components/FavoriteButton';
import { Link } from 'react-router';

export default function UsersPage() {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const status = useAppSelector(selectUsersStatus);
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(usersRequested());
    }
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') {
    return <p>Загрузка сотрудников</p>;
  }
  if (status === 'failed') {
    return (
      <div>
        <p>Ошибка {error}</p>
        <button onClick={() => dispatch(usersRequested())}>
          Повторить
        </button>
      </div>
    );
  }

  return (
    <section>
      <h1>Команда</h1>
      {users.length === 0 ? (
        <p>Нет сотрудников</p>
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