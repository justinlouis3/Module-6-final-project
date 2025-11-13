import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/Searchbar.jsx';

function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const API_KEY = '807e53ee';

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
    <div style={{ minHeight: '100vh', padding: '40px' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '40px'
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: 'white',
            color: 'black',
            border: 'none',
            borderRadius: '5px'
          }}
        >
          Back to Home
        </button>
        <h2 style={{ color: 'white' }}>Search Movies</h2>
        <div style={{ width: '120px' }}></div> {/* Spacer for centering */}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <SearchBar 
          searchTerm={searchTerm}
          onSearchChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          onSearch={searchMovies}
        />
      </div>

      {/* Grid Layout for Movies */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => navigate(`/details/${movie.imdbID}`)}
            style={{
              border: '1px solid white',
              padding: '15px',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              backgroundColor: 'rgba(255, 255, 255, 0.1)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/200x300'}
              alt={movie.Title}
              style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '5px' }}
            />
            <h3 style={{ color: 'white', fontSize: '16px', marginTop: '10px' }}>
              {movie.Title}
            </h3>
            <p style={{ color: '#ccc', fontSize: '14px' }}>
              {movie.Year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;