function SearchBar({ searchTerm, onSearchChange, onKeyPress, onSearch }) {
  return (
    <div>
      <input 
        type="text" 
        placeholder="Search movies..." 
        value={searchTerm}
        onChange={onSearchChange}
        onKeyPress={onKeyPress}
        style={{
          padding: '10px',
          width: '300px',
          fontSize: '16px'
        }}
      />
      <button 
        onClick={onSearch}
        style={{
          padding: '10px 20px',
          marginLeft: '10px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
