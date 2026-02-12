import React from 'react';
import './MovieDetail.css';

// Reuse color generator
const stringToColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return '#' + '00000'.substring(0, 6 - c.length) + c;
}

function MovieDetail({ movie, onBack }) {
    if (!movie) return <div className="error">Movie not found</div>;

    // Format runtime
    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;
    const runtimeString = `${hours}h ${minutes}m`;

    const releaseYear = new Date(movie.release_date).getFullYear();

    // Dynamic background for header
    const color1 = stringToColor(movie.title);
    const color2 = stringToColor(movie.title + 'salt');
    const gradientStyle = {
        background: `linear-gradient(135deg, ${color1}, ${color2})`
    };

    return (
        <div className="movie-detail" onClick={onBack}>
            <div className="detail-container" onClick={(e) => e.stopPropagation()}>
                <button className="back-button" onClick={onBack}>×</button>

                <div className="detail-header">
                    <div className="detail-header-bg" style={gradientStyle}></div>
                    <div className="detail-header-content">
                        <h2>{movie.title}</h2>
                        {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}
                    </div>
                </div>

                <div className="detail-body">
                    <div className="meta-row">
                        <span className="match-score">{movie.vote_average * 10}% Match</span>
                        <span className="year">{releaseYear}</span>
                        <span className="maturity-rating">13+</span>
                        <span className="runtime">{runtimeString}</span>
                        <span className="status">{movie.status}</span>
                    </div>

                    <div className="detail-grid">
                        <div className="detail-overview">
                            <p>{movie.overview}</p>
                        </div>

                        <div className="detail-sidebar">
                            <div className="sidebar-item">
                                <span>Cast:</span>
                                <span>Specific actors not in dataset</span>
                            </div>
                            <div className="sidebar-item">
                                <span>Genres:</span>
                                <span>Drama, Action (Mock)</span>
                            </div>
                            <div className="sidebar-item">
                                <span>This movie is:</span>
                                <span>Exciting, Emotional</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MovieDetail;
