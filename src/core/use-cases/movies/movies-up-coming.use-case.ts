import {HttpAdapter} from '../../../config/adapters/http/http.adapter';
import {MovieDBMoviesResponse} from '../../../infraestructure/interfaces/movies-db.responses';
import {MovieMapper} from '../../../infraestructure/mappers/movie.mapper';
import type {Movie} from '../../entities/movie.entity';

export const moviesUpComingUseCase = async (
  fetcher: HttpAdapter,
): Promise<Movie[]> => {
  try {
    const upComing = await fetcher.get<MovieDBMoviesResponse>('/upcoming');
    return upComing.results.map(MovieMapper.fromMovieDbResultToEntity);
  } catch (error) {
    throw new Error('Error fetching movies - upComing');
  }
};
