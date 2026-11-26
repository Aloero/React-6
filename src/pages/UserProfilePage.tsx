import { useParams } from 'react-router';
import { useAppSelector } from '../store/hooks';
import { selectUserById } from '../store/selectors';

export default function UserProfilePage() {
  const { userId } = useParams();

  const user = useAppSelector(state =>
    selectUserById(state, userId ?? '')
  );

  if (!user) return null;

  return (
    <section>
      <h2>Информация о сотруднике</h2>
      <p>Имя: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>ID: {user.id}</p>
    </section>
  );
}