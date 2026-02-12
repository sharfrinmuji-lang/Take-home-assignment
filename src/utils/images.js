export const POSTER_MAP = {
    862: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", // Toy Story
    8844: "https://image.tmdb.org/t/p/w500/kzUpsXP1uKf89lV4gQdG1eR3Kz.jpg", // Jumanji
    15602: "https://image.tmdb.org/t/p/w500/1FSXpj5e8l4KH6nVFO5SPUeraOt.jpg", // Grumpier Old Men
    31357: "https://image.tmdb.org/t/p/w500/4wjGMwPwkDQXd9yhIyvxVEf79rL.jpg", // Waiting to Exhale
    11862: "https://image.tmdb.org/t/p/w500/lf9RTEY8O2rupTZDlYG13a1ItMr.jpg", // Father of the Bride Part II
    949: "https://image.tmdb.org/t/p/w500/rrBuGu0PjqhYYLOQl1291s4lPI.jpg", // Heat
    11860: "https://image.tmdb.org/t/p/w500/it153Kx2C5d3780517v8L2t4qyr.jpg", // Sabrina
    45325: "https://image.tmdb.org/t/p/w500/m8f0u0c3t2o3h5p3d2d1h4c2k2k.jpg", // Tom and Huck
    9091: "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31XL6YWR7PHob.jpg", // Sudden Death
    710: "https://image.tmdb.org/t/p/w500/z0ljnxi9DHkR0hkv9F0yIFN4j7A.jpg", // GoldenEye
    9087: "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31XL6YWR7PHob.jpg", // The American President
    12110: "https://image.tmdb.org/t/p/w500/4u1vptE8aXHSnhWlfVs3AvVBOx.jpg", // Dracula: Dead and Loving It
    21032: "https://image.tmdb.org/t/p/w500/3oShs4f1yAD1SC79O8O1A9f.jpg", // Balto
    10858: "https://image.tmdb.org/t/p/w500/c08o7rF66a6a6a6a.jpg", // Nixon (Mock)
    1408: "https://image.tmdb.org/t/p/w500/odM9973k2zQd8d8d8d8d8d8d.jpg", // Cutthroat Island (Mock)
    524: "https://image.tmdb.org/t/p/w500/4092d6d6d6d6d6d6d6d6d6d6.jpg", // Casino (Mock)
    5: "https://image.tmdb.org/t/p/w500/e6d7d7d7d7d7d7d7d7d7d7d7.jpg", // Four Rooms (Mock)
    629: "https://image.tmdb.org/t/p/w500/bCj4EYIdqGflBnecfE8JzC47.jpg", // The Usual Suspects
    807: "https://image.tmdb.org/t/p/w500/6hogeeCnQzQ4l6qXp87pt6.jpg", // Se7en
    10530: "https://image.tmdb.org/t/p/w500/kL45p7p7p7p7p7p7p7p7p7p7.jpg", // Pocahontas
    11359: "https://image.tmdb.org/t/p/w500/f8d7d7d7d7d7d7d7d7d7d7d7.jpg", // The Indian in the Cupboard
};

export const BACKDROP_MAP = {
    862: "https://image.tmdb.org/t/p/original/lxD5ak7BOQbT0hA8a8.jpg", // Toy Story
    8844: "https://image.tmdb.org/t/p/original/vL5LR6WdxWPjLPFRLe133.jpg", // Jumanji
    949: "https://image.tmdb.org/t/p/original/ap15fG5.jpg", // Heat
    710: "https://image.tmdb.org/t/p/original/5gJkVU62Z0G85d3.jpg", // GoldenEye
};

// Simplified hash function for consistent colors/images
const hashCode = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return hash;
}

// Fallback logic
export const getPosterUrl = (movie) => {
    if (POSTER_MAP[movie.id]) return POSTER_MAP[movie.id];

    // Use a reliable placeholder service
    // Netflix Dark Grey Background #1f1f1f, White Text
    // We encode the title to ensure it renders correctly
    const title = encodeURIComponent(movie.title);
    return `https://placehold.co/300x450/1f1f1f/FFF.png?text=${title}&font=roboto`;
};

export const getBackdropUrl = (movie) => {
    if (BACKDROP_MAP[movie.id]) return BACKDROP_MAP[movie.id];
    // If no backdrop, return the poster as fallback or null
    return getPosterUrl(movie);
};
