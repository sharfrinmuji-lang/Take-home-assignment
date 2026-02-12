import React from 'react';
import './MovieList.css';
import MovieCard from './MovieCard';

function MovieList({ movies, onMovieClick }) {
    if (!movies) return null;

    return (
        <div className="movie-list">
            {movies.map(movie => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={onMovieClick}
                />
            ))}
        </div>
    );
}

export default MovieList;
