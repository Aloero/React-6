import { useEffect } from 'react';
import { useParams, NavLink, Outlet } from 'react-router';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectUserById, selectUsersStatus, selectUsersError } from '../store/selectors';
import { usersRequested } from '../store/usersSlice';
import FavoriteButton from './FavoriteButton';

export default function UserLayout() {
  const { userId } = useParams();
  const dispatch = useAppDispatch();
  const user = useAppSelector(state =>
    selectUserById(state, userId ?? '')
  );

  const status = useAppSelector(selectUsersStatus);
  const error = useAppSelector(selectUsersError);
  useEffect(() => {
    if (status === 'idle') {
      dispatch(usersRequested());
    }
  }, [status, dispatch]);

  if (status === 'idle' || status === 'loading') {
    return <p>Загрузка сотрудника</p>;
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
  if (!user) {
    return <p>Сотрудник не найден</p>;
  }

  return (
    <section>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <FavoriteButton userId={user.id} />
      <nav>
        <NavLink to="." end>Профиль</NavLink>
        <NavLink to="tasks">Задачи</NavLink>
      </nav>
      <Outlet />
    </section>
  );
}