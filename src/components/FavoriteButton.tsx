import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/uiSlice';
import { selectFavoriteIds } from '../store/selectors';

interface FavoriteButtonProps {
  userId: string;
}

export default function FavoriteButton({ userId }: FavoriteButtonProps) {
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const isFavorite = favoriteIds.includes(userId);

  return (
    <button onClick={() => dispatch(toggleFavorite(userId))}>
      {isFavorite ? 'Убрать из избранного' : 'В избранное'}
    </button>
  );
}