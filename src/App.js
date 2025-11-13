import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import SearchBar from './components/Searchbar.jsx';
import Home from './pages/Home';
import Search from './pages/Search';
import Details from './pages/Details';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const API_KEY = '807e53ee'; // My api key they emailed me

  const searchMovies = async () => {
    if (searchTerm.trim() === '') return;
    
    const response = await fetch(
      `https://www.omdbapi.com/?s=${searchTerm}&apikey=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.Search) {
      setMovies(data.Search);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies();
    }
  };

  return (
    <Router>
      <div className="App" style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',  
  minHeight: '100vh',
  flexDirection: 'column',
  paddingTop: '100px',
  marginTop: '-400px'  // Adjust this if you want to move it higher or lower
}}>
        <div style={{ 
        border: '2px solid white',
        padding: '10px',
        width: 'fit-content',
        color: 'white',
        marginBottom: '20px'
      }}>
        <strong>Home</strong>
      </div>
      
      <div>
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          onSearch={searchMovies}
        />
        <p style={{ color: 'white', marginBottom: '1px', fontSize: '25px' }}>
          <strong>Refresh the page to go back home</strong>
        </p>
      </div>

      <div style={{ marginTop: '40px', color: 'white' }}>
        {movies.map((movie) => (
          <div key={movie.imdbID} style={{ 
            border: '1px solid white', 
            padding: '10px', 
            marginBottom: '10px',
            width: '400px'
          }}>
            <img src={movie.Poster} alt={movie.Title} style={{ width: '100px' }} />
            <h3>{movie.Title}</h3>
            <p>Year: {movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
    <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/details/:id" element={<Details />} />
        </Routes>
    </Router>
  );
}

export default App;
