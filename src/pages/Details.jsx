import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const API_KEY = '807e53ee';

  useEffect(() => {
    const fetchMovieDetails = async () => {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
      );
      const data = await response.json();
      setMovie(data);
    };

    fetchMovieDetails();
  }, [id]);

  if (!movie) {
    return <div style={{ color: 'white', padding: '40px' }}>Loading...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', padding: '40px', color: 'white' }}>
      <button
        onClick={() => navigate('/search')}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: 'white',
          color: 'black',
          border: 'none',
          borderRadius: '5px',
          marginBottom: '30px'
        }}
      >
        Back to Search
      </button>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        display: 'flex',
        gap: '40px',
        flexWrap: 'wrap'
      }}>
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
          alt={movie.Title}
          style={{ width: '300px', borderRadius: '10px' }}
        />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1 style={{ fontSize: '36px', marginBottom: '10px' }}>{movie.Title}</h1>
          <p style={{ fontSize: '18px', color: '#ccc', marginBottom: '20px' }}>
            {movie.Year} • {movie.Runtime} • {movie.Rated}
          </p>
          
          <div style={{ marginBottom: '20px' }}>
            <strong>Genre:</strong> {movie.Genre}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <strong>Director:</strong> {movie.Director}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <strong>Cast:</strong> {movie.Actors}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <strong>Plot:</strong> {movie.Plot}
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <strong>IMDb Rating:</strong> {movie.imdbRating}/10
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;