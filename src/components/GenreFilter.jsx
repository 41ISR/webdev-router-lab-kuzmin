import { useSearchParams } from 'react-router-dom';

export default function GenreFilter({ genres }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentGenre = searchParams.get('genre') || '';

  function selectGenre(genreId) {
    setSearchParams(genreId ? { genre: genreId } : {});
  }

  return (
    <div className="genres">
      {genres.map((genre) => (
        <button
          key={genre.id || 'all'}
          type="button"
          className={'genre-btn' + (genre.id === currentGenre ? ' active' : '')}
          onClick={() => selectGenre(genre.id)}
        >
          {genre.label}
        </button>
      ))}
    </div>
  );
}
