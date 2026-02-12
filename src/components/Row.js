import React from 'react';
import './Row.css';
import MovieCard from './MovieCard';

function Row({ title, movies, onMovieClick, myList, onToggleMyList }) {
    return (
        <div className="row">
            <h2 className="row-title">{title}</h2>
            <div className="row-posters">
                {movies.map(movie => (
                    <div key={movie.id} className="row-poster-container">
                        <MovieCard
                            movie={movie}
                            onClick={onMovieClick}
                            isInList={myList?.some(m => m.id === movie.id)}
                            onToggleMyList={onToggleMyList}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Row;
