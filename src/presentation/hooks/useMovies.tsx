import {useEffect, useState} from 'react';
import type {Movie} from '../../core/entities/movie.entity';
import * as UseCases from '../../core/use-cases/movies/now-playing.use-case';
import * as UseCasesPopular from '../../core/use-cases/movies/movies-popular.use-cases';
import * as UseCasesTopRated from '../../core/use-cases/movies/movies-top-rated.use-cases';
import * as UseCasesUpComing from '../../core/use-cases/movies/movies-up-coming.use-case';

import {movieDbFetcher} from '../../config/adapters/movieDB.adapter';
export const useMovies = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [nowPlaying, setnowPlaying] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [upComing, setUpcoming] = useState<Movie[]>([]);

  useEffect(() => {
    initialLoad();
  }, []);
  const initialLoad = async () => {
    const nowPlayingMoviesPromise = await UseCases.moviesNowPlayingUseCase(
      movieDbFetcher,
    );
    const popularPromise = await UseCasesPopular.moviesPopularUseCase(
      movieDbFetcher,
    );
    const topRatedPromise = await UseCasesTopRated.moviesTopRatedUseCase(
      movieDbFetcher,
    );
    const upComingPromise = await UseCasesUpComing.moviesUpComingUseCase(
      movieDbFetcher,
    );
    const [nowPlayingMovies, popularMovies, topRatedMovies, upcomingMovies] =
      await Promise.all([
        nowPlayingMoviesPromise,
        popularPromise,
        topRatedPromise,
        upComingPromise,
      ]);
    setnowPlaying(nowPlayingMoviesPromise);
    setPopular(popularPromise);
    setTopRated(topRatedPromise);
    setUpcoming(upComingPromise);
  };
  return {
    isLoading,
    nowPlaying,
    popular,
    topRated,
    upComing,
  };
};
