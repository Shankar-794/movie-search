import { useState, useEffect } from 'react';
import './App.css';
const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}`;
function App() {
  // 1. STATE: Where do we keep the data?
  // - Search Term: What the user is typing (String)
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  // - Movies: The list of movies we found (Array)
  // - Loading: Are we waiting? (Boolean)

  // 2. EFFECT / FUNCTION: How do we get data?
  // - Create a function `searchMovies`
  const searchMovies = async (title) => {
    
    const response = await fetch(`${API_URL}&s=${title}`)

    const data = await response.json();
    setMovies(data.Search || []);
  };

  useEffect(()=>{
    searchMovies('Avengers');
  },[]);
  // - "s" stands for "search"
  // - Save the results into the Movies state

  // 3. RENDER: What does the user see?
  // - A Search Bar (Input + Button)
  // - A Movie Card Component (Image, Title, Year)
  return (
    <div className="app">
      <h1>MovieLand</h1>

      {/* SEARCH BAR */}
      <div className="search">
        <input
          placeholder="Search for movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchMovies(searchTerm)}
        />
        <button onClick={() => searchMovies(searchTerm)}>
          Search
        </button>
      </div>

      {/* MOVIE LIST */}
      <div className="container">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div className="movie" key={movie.imdbID}>
              <div>
                <p>{movie.Year}</p>
              </div>
              <div>
                <img src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400'} alt={movie.Title} />
              </div>
              <div>
                <span>{movie.Type}</span>
                <h3>{movie.Title}</h3>
              </div>
            </div>
          ))
        ) : (
          <div className="empty">
            <h2>No movies found</h2>
          </div>
        )}
      </div>
    </div>
  );
}
export default App;