import moviesData from './data/movies.json';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  // ... existing state ...

  useEffect(() => {
    // Load data from local JSON instead of API
    setMovies(moviesData);
    if (moviesData && moviesData.length > 0) {
      const random = moviesData[Math.floor(Math.random() * moviesData.length)];
      setFeaturedMovie(random);
    }
  }, []);

  const handleMovieClick = (movieId) => {
    setSelectedMovieId(movieId);
  };

  const handleBack = () => {
    setSelectedMovieId(null);
  };

  // Toggle Watchlist
  const toggleMyList = (movie) => {
    if (myList.some(m => m.id === movie.id)) {
      setMyList(myList.filter(m => m.id !== movie.id));
    } else {
      setMyList([...myList, movie]);
    }
  };

  // Filter movies based on search term
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRowMovies = (start, end) => {
    if (!movies || movies.length === 0) return [];
    return movies.slice(start, end);
  }

  // Handle View Change (resets search and selection)
  const handleViewChange = (view) => {
    setCurrentView(view);
    setSearchTerm('');
    setSelectedMovieId(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="App">
      <header className="App-header glass">
        <h1 className="brand-title" onClick={() => handleViewChange('home')}>MOVIEDB</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <nav className="nav-links">
          <span
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => handleViewChange('home')}>Home</span>
          <span
            className={`nav-link ${currentView === 'tv' ? 'active' : ''}`}
            onClick={() => handleViewChange('tv')}>TV Shows</span>
          <span
            className={`nav-link ${currentView === 'movies' ? 'active' : ''}`}
            onClick={() => handleViewChange('movies')}>Movies</span>
          <span
            className={`nav-link ${currentView === 'new' ? 'active' : ''}`}
            onClick={() => handleViewChange('new')}>New & Popular</span>
          <span
            className={`nav-link ${currentView === 'list' ? 'active' : ''}`}
            onClick={() => handleViewChange('list')}>My List</span>
        </nav>
      </header>
      <main>
        {selectedMovieId ? (
          <MovieDetail
            movie={movies.find(m => m.id === selectedMovieId)}
            onBack={handleBack}
          />
        ) : (
          <>
            {/* Search takes precedence */}
            {searchTerm ? (
              <div style={{ marginTop: '100px' }}>
                <h2 style={{ marginLeft: '4%', marginBottom: '20px' }}>Search Results</h2>
                <MovieList movies={filteredMovies} onMovieClick={handleMovieClick} />
              </div>
            ) : (
              // VIEW SWITCHER
              <>
                {currentView === 'home' && (
                  <>
                    <HeroSection movie={featuredMovie} />
                    {myList.length > 0 && (
                      <Row title="My List" movies={myList} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                    )}
                    <Row title="Trending Now" movies={getRowMovies(0, 8)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                    <Row title="Top Rated" movies={getRowMovies(8, 16)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                    <Row title="Action Thrillers" movies={getRowMovies(16, 24)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                    <Row title="New Releases" movies={getRowMovies(5, 12)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                  </>
                )}

                {currentView === 'tv' && (
                  <div className="placeholder-page">
                    <div style={{ textAlign: 'center', padding: '150px 20px' }}>
                      <h1>TV Shows</h1>
                      <p>Great TV shows are coming soon to MOVIEDB.</p>
                    </div>
                  </div>
                )}

                {currentView === 'movies' && (
                  <div style={{ marginTop: '100px' }}>
                    <h2 style={{ marginLeft: '4%', marginBottom: '20px' }}>All Movies</h2>
                    <MovieList movies={movies} onMovieClick={handleMovieClick} />
                  </div>
                )}

                {currentView === 'new' && (
                  <div style={{ marginTop: '100px' }}>
                    <Row title="New Releases" movies={getRowMovies(5, 12)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                    <Row title="Trending Now" movies={getRowMovies(0, 8)} onMovieClick={handleMovieClick} myList={myList} onToggleMyList={toggleMyList} />
                  </div>
                )}

                {currentView === 'list' && (
                  <div style={{ marginTop: '100px' }}>
                    <h2 style={{ marginLeft: '4%', marginBottom: '20px' }}>My List</h2>
                    {myList.length > 0 ? (
                      <MovieList movies={myList} onMovieClick={handleMovieClick} />
                    ) : (
                      <div style={{ textAlign: 'center', padding: '50px', color: '#999' }}>
                        <p>You haven't added any movies to your list yet.</p>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            <Footer />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
