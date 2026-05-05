import { useState } from "react";
import type { Film } from "../types";

interface FilmCardProps {
  film: Film;
  onDelete: (id: number) => void;
  onUpdate: (id: number, title: string, body: string) => void;
}

function FilmCard({ film, onDelete, onUpdate }: FilmCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(film.title);
  const [body, setBody] = useState(film.body);

  const handleSave = () => {
    onUpdate(film.id, title, body);
    setIsEditing(false);
  };

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      {isEditing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea value={body} onChange={(e) => setBody(e.target.value)} />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <h3>{film.title}</h3>
          <p>{film.body}</p>
        </>
      )}

      <button onClick={() => setIsEditing(!isEditing)}>Edit</button>
      <button onClick={() => onDelete(film.id)}>Delete</button>
    </div>
  );
}

export default FilmCard;
