import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addNowPlayingMovies, addPopularMovies, addTopRatedMovies, addUpcomingMovies } from "../utils/moviesSlice";
import { API_OPTIONS } from '../utils/constants';

const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const getUpcomingMovies = async () => {
    try {
      const response = await fetch(
        "https://api.themoviedb.org/3/movie/upcoming?page=1",
        API_OPTIONS,
      );
      const data = await response.json();
      dispatch(addUpcomingMovies(data.results));
    } catch (error) {
      console.error("Error fetching upcoming movies:", error);
    }
  };
  useEffect(() => {
    getUpcomingMovies();
  }, []);

};

export default useUpcomingMovies;
