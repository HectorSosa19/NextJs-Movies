import {HttpAdapter} from '../../../config/adapters/http/http.adapter';
import {MovieDBMoviesResponse} from '../../../infraestructure/interfaces/movies-db.responses';
import {MovieMapper} from '../../../infraestructure/mappers/movie.mapper';
import type {Movie} from '../../entities/movie.entity';

export const moviesPopularUseCase = async (
  fetcher: HttpAdapter,
): Promise<Movie[]> => {
  try {
    const popular = await fetcher.get<MovieDBMoviesResponse>('/popular');
    return popular.results.map(MovieMapper.fromMovieDbResultToEntity);
  } catch (error) {
    throw new Error('Error fetching movies - popular');
  }
};
