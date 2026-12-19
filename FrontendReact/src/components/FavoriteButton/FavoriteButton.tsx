import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

interface FavoriteButtonProps {
  kind: 'team' | 'player';
  id: number;
  label?: string;
}

const storageKey = (kind: 'team' | 'player') => `myfooty-${kind}-favorites`;

function readFavorites(kind: 'team' | 'player') {
  try {
    return JSON.parse(localStorage.getItem(storageKey(kind)) ?? '[]') as number[];
  } catch {
    return [];
  }
}

function FavoriteButton({ kind, id, label }: FavoriteButtonProps) {
  const [active, setActive] = useState(() => readFavorites(kind).includes(id));

  useEffect(() => {
    const refresh = () => setActive(readFavorites(kind).includes(id));
    window.addEventListener('favorites-changed', refresh);
    return () => window.removeEventListener('favorites-changed', refresh);
  }, [id, kind]);

  const toggle = () => {
    const current = readFavorites(kind);
    const next = current.includes(id)
      ? current.filter((favoriteId) => favoriteId !== id)
      : [...current, id];

    localStorage.setItem(storageKey(kind), JSON.stringify(next));
    setActive(next.includes(id));
    window.dispatchEvent(new CustomEvent('favorites-changed'));
  };

  return (
    <button
      type="button"
      className={`favorite-button ${active ? 'is-favorite' : ''}`}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle();
      }}
      aria-label={`${active ? 'Remove' : 'Add'} ${label ?? kind} ${active ? 'from' : 'to'} favorites`}
      title={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Star size={19} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}

export default FavoriteButton;
