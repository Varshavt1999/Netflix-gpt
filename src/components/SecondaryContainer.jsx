import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  if (!movies) return null;
  return (
    movies && (
      <div className="overflow-hidden bg-black">
        <div className="relative z-20 -mt-24 pl-3 sm:-mt-36 sm:pl-6 md:-mt-52 md:pl-12">
          <MovieList title="Now Playing" movies={movies?.nowPlayingMovies} />
          <MovieList title="Popular" movies={movies.popularMovies} />
          <MovieList title="Upcoming" movies={movies?.upcomingMovies} />
          <MovieList title="Top Rated" movies={movies?.topRatedMovies} />
          
        </div>
      </div>
    )
  );
};

export default SecondaryContainer;
