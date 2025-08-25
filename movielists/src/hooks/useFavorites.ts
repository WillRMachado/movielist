import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { addFavorite, removeFavorite, toggleFavorite } from '../store/favorites/favoritesSlice';

export const useFavorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.shows);

  return {
    favorites,
    isFavorite: (showId: number) => favorites.includes(showId),
    addFavorite: (showId: number) => dispatch(addFavorite(showId)),
    removeFavorite: (showId: number) => dispatch(removeFavorite(showId)),
    toggleFavorite: (showId: number) => dispatch(toggleFavorite(showId)),
  };
};
