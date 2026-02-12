import React, { useState } from 'react';
import './MovieList.css';
import { getPosterUrl } from '../utils/images';

// Helper for consistent gradient based on title
const stringToColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return '#' + '00000'.substring(0, 6 - c.length) + c;
}

function MovieCard({ movie, onClick, isInList, onToggleMyList }) {
    const [imageError, setImageError] = useState(false);
    const imageUrl = getPosterUrl(movie);

    const handleImageError = (e) => {
        e.target.style.display = 'none';
        setImageError(true);
    };

    const handleToggleClone = (e) => {
        e.stopPropagation(); // Don't trigger card click
        if (onToggleMyList) onToggleMyList(movie);
    };

    // Gradient Fallback
    const color1 = stringToColor(movie.title);
    const color2 = stringToColor(movie.title.split('').reverse().join(''));

    const gradientStyle = {
        background: `linear-gradient(135deg, ${color1}AA, ${color2}DD)`,
        backgroundColor: '#222',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        boxSizing: 'border-box',
        textAlign: 'center',
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '800',
        fontSize: '1.4rem',
        textTransform: 'uppercase',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1
    };

    return (
        <div className="movie-card" onClick={() => onClick(movie.id)}>
            <div className="poster-wrapper">
                <div style={gradientStyle}>
                    {movie.title}
                </div>

                <img
                    src={imageUrl}
                    alt={movie.title}
                    className="movie-poster"
                    style={{ display: imageError ? 'none' : 'block', position: 'relative', zIndex: 2 }}
                    onError={handleImageError}
                />

                {/* Watchlist Button Overlay */}
                {onToggleMyList && (
                    <button
                        className={`watchlist-btn ${isInList ? 'in-list' : ''}`}
                        onClick={handleToggleClone}
                        title={isInList ? "Remove from List" : "Add to List"}
                    >
                        {isInList ? '✓' : '+'}
                    </button>
                )}
            </div>

            <div className="card-overlay"></div>

            <div className="card-content">
                <div className="rating-badge">
                    {Math.round(movie.vote_average * 10)}% Match
                </div>
                <h3 className="movie-title">{movie.title}</h3>
                <div className="card-details">
                    <p className="tagline">{movie.tagline}</p>
                    <div className="tags">
                        <span>HD</span>
                        <span>5.1</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieCard;
