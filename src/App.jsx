import { useEffect, useState } from "react";
import { useDebounce } from "react-use";

import heroImg from "./assets/heroImg.png";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [error, setError] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setError("");
    try {
      if (!API_KEY) {
        throw new Error("Missing TMDB API key. Set VITE_TMDB_API_KEY in .env");
      }

      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&api_key=${API_KEY}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}`;

      console.log("Fetching movies:", endpoint);

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(`Request failed (${response.status}): ${text}`);
      }

      const data = await response.json();
      if (data.Response === "False") {
        setError(data.Error || "Failed to fetch movies");
        setMovieList([]);
        return;
      }
      setMovieList(data.results || []);
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setError("Error fetching movies! please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);
  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <h1>
            <img src={heroImg} alt="hero image" />
            Find<span className="text-gradient"> movies</span> you like!
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          <h1 className="text-white text-3xl text-bold ">{searchTerm}</h1>
        </header>

        <section className="all-movies">
          <h2 className="mt-40px">All Movies</h2>

          {isloading ? (
            <Spinner />
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <div key={movie.id}>
                  <MovieCard movie={movie} />{" "}
                </div>
              ))}
            </ul>
          )}

          {error && <p className="error-message">{error}</p>}
        </section>
      </div>
    </main>
  );
};

export default App;
