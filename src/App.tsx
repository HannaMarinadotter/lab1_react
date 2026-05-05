import { useEffect, useState } from "react";
import type { Film } from "./types";
import SearchBar from "./components/SearchBar";
import FilmList from "./components/FilmList";
import FilmForm from "./components/FilmForm";
import "./App.css";

function App() {
  const [films, setFilms] = useState<Film[]>([]);
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchFilms = async () => {
      setLoading(true);

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data: Film[] = await res.json();
        setFilms(data.slice(0, 10));
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  const handleAddFilm = async (title: string, body: string) => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      });

      const newFilm: Film = await res.json();
      setFilms([newFilm, ...films]);
    } catch {
      setError("Could not add movie");
    }
  };

  const handleDeleteFilm = async (id: number) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
      });

      setFilms(films.filter((film) => film.id !== id));
    } catch {
      setError("Could not delete movie");
    }
  };

  const handleUpdateFilm = async (id: number, title: string, body: string) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id,
            title,
            body,
            userId: 1,
          }),
        }
      );

      const updatedFilm: Film = await res.json();

      setFilms(
        films.map((film) =>
          film.id === id ? updatedFilm : film
        )
      );
    } catch {
      setError("Could not update movie");
    }
  };

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "20px", width: "400px" }}>
        <h1>Movie List</h1>

        <FilmForm onAddFilm={handleAddFilm} />

        <SearchBar search={search} setSearch={setSearch} />

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && (
          <FilmList
            films={filteredFilms}
            onDelete={handleDeleteFilm}
            onUpdate={handleUpdateFilm}
          />
        )}
      </div>
    </div>
  );
}

export default App;
