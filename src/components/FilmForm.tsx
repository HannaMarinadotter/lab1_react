import { useState } from "react";

interface FilmFormProps {
  onAddFilm: (title: string, body: string) => void;
}

function FilmForm({ onAddFilm }: FilmFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAddFilm(title, body);

    setTitle("");
    setBody("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Movie description"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button type="submit">Add movie</button>
    </form>
  );
}

export default FilmForm;
