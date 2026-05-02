import type { Film } from "../types";
import FilmCard from "./FilmCard";

interface FilmListProps {
  films: Film[];
}

function FilmList({ films }: FilmListProps) {
  if (films.length === 0) {
    return <p>No movies found</p>;
  }

  return (
    <div>
      {films.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  );
}

export default FilmList;
