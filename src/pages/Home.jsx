import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      flexDirection: 'column',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Movie Search App</h1>
      <p style={{ fontSize: '20px', marginBottom: '40px' }}>
        Find your favorite movies
      </p>
      <button
        onClick={() => navigate('/search')}
        style={{
          padding: '15px 30px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: 'white',
          color: 'black',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Start Searching
      </button>
    </div>
  );
}

export default Home;