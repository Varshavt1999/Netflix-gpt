import React from "react";
import { useSelector } from "react-redux";
import { IMG_CDN_URL } from "../utils/constants";

const GptMovieSuggesions = () => {
  const movieResults = useSelector((store) => store.gpt.movieResults);
  const movies = movieResults?.filter(Boolean) ?? [];

  if (!movies.length) return null;

  return (
    <section className="relative mt-12 bg-linear-to-b from-black/90 via-black/60 to-black px-4 py-8 text-white shadow-[0_-24px_60px_rgba(0,0,0,0.8)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
              Picked for you
            </p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Recommended Movies
            </h2>
          </div>
          <span className="hidden text-sm text-zinc-400 sm:block">
            {movies.length} titles
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5">
          {movies.map((movie) => (
            <article
              key={movie.id}
              className="group relative isolate overflow-hidden rounded-xl bg-zinc-900 shadow-lg shadow-black/40 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/70 hover:ring-white/25"
            >
              {movie.poster_path ? (
                <img
                  src={`${IMG_CDN_URL}${movie.poster_path}`}
                  alt={`${movie.title} poster`}
                  className="aspect-2/3 w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex aspect-2/3 items-center justify-center bg-linear-to-br from-zinc-800 to-zinc-950 p-4 text-center text-sm text-zinc-400">
                  No poster available
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/80 to-transparent px-3 pb-3 pt-12 sm:px-4 sm:pb-4">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug sm:text-base">
                  {movie.title}
                </h3>
                {movie.release_date && (
                  <p className="mt-1 text-xs font-medium text-zinc-300">
                    {movie.release_date.slice(0, 4)}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GptMovieSuggesions;
