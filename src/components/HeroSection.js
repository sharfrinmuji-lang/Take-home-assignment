import React, { useState } from 'react';
import './HeroSection.css';
import { getBackdropUrl } from '../utils/images';

function HeroSection({ movie }) {
    const [imageError, setImageError] = useState(false);

    if (!movie) return null;

    const backdropUrl = getBackdropUrl(movie);

    // Gradient fallback if image fails
    const fallbackStyle = {
        background: `linear-gradient(135deg, #4b0d0d, #000000)`,
    };

    const style = (backdropUrl && !imageError)
        ? { backgroundImage: `url(${backdropUrl})`, backgroundSize: 'cover' }
        : fallbackStyle;

    return (
        <div className="hero-container">
            {/* Background Layer */}
            <div
                className="hero-background"
                style={style}
            >
                {/* Hidden img to detect error if using URL */}
                {backdropUrl && (
                    <img
                        src={backdropUrl}
                        alt="hidden-backdrop"
                        style={{ display: 'none' }}
                        onError={() => setImageError(true)}
                    />
                )}
            </div>

            <div className="hero-content">
                <h1 className="hero-title">{movie.title}</h1>
                <p className="hero-overview">{movie.overview}</p>
                <div className="hero-buttons">
                    <button className="hero-btn play-btn">▶ Play</button>
                    <button className="hero-btn info-btn">ℹ More Info</button>
                </div>
            </div>
            <div className="hero-fade-bottom"></div>
        </div>
    );
}

export default HeroSection;
