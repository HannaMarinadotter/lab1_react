import { useEffect, useState } from "react";
import type { Film } from "./types";
import SearchBar from "./components/SearchBar";
import FilmList from "./components/FilmList";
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
        setFilms(data);
      } catch {
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchFilms();
  }, []);

  const filteredFilms = films.filter((film) =>
    film.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie List</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && <FilmList films={filteredFilms} />}
    </div>
  );
}

export default App;
