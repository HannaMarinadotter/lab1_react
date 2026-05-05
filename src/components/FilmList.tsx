import type { Film } from "../types";
import FilmCard from "./FilmCard";

interface FilmListProps {
  films: Film[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, title: string, body: string) => void;
}

function FilmList({ films, onDelete, onUpdate }: FilmListProps) {
  if (films.length === 0) {
    return <p>No movies found</p>;
  }

  return (
    <div>
      {films.map((film) => (
        <FilmCard
          key={film.id}
          film={film}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default FilmList;
