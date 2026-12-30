import { useEffect } from "react";
import { addTrailerVideo } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  const trailerVideo= useSelector((store) => store.movies.trailerVideo)
  const getMovieVideo = async () => {
    const url = `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`;
    const response = await fetch(url, API_OPTIONS);
    const json = await response.json();
    const trailers = json.results.filter((video) => video.type === "Trailer");
    const trailer = trailers.length > 0 ? trailers[0] : json.results[0];
    dispatch(addTrailerVideo(trailer));
  };
  useEffect(() => {
    !trailerVideo && getMovieVideo();
  }, [movieId]);
};

export default useMovieTrailer;
