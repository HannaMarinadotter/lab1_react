import type { Film } from "../types";

interface FilmCardProps {
  film: Film;
}

function FilmCard({ film }: FilmCardProps) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{film.title}</h3>
      <p>{film.body}</p>
    </div>
  );
}

export default FilmCard;
