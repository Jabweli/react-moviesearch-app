import React, { useEffect, useState } from 'react'
import "./App.css";
import SearchBar from './components/SearchBar';
import fetchMovies from './service/api';
import Loader from './components/Loader';
import MovieList from './components/MovieList';

// objectives
// - useEffect hook
// - api - what apis are and how to do api requests - fetch javascript
// - async javascript


export default function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Batman");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setLoading(true)

    try {
      const data = await fetchMovies(searchTerm);

      setMovies(data.Search);
    } catch (error) {
      console.log(error)
      setError("Something went wrong");
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    handleSearch();
  }, []);


  return (
    <div className='app'>
      <h1>Movie Search App</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={handleSearch}/>

      {
        loading ? <Loader /> : <MovieList movies={movies} />
      }
    </div>
  )
}
