import { NavLink } from 'react-router';
import { useAppSelector } from '../store/hooks';
import { selectFavoriteCount } from '../store/selectors';

export default function Header() {
  const favoriteCount = useAppSelector(selectFavoriteCount);

  return (
    <header>
      <nav>
        <NavLink to="/users">Команда</NavLink>
        <NavLink to="/favorites">
          Избранное ({favoriteCount})
        </NavLink>
      </nav>
    </header>
  );
}