import {AxiosAdapter} from './http/axios.adapter';
import {MOVIE_DB_KEY} from '../env';

export const movieDbFetcher = new AxiosAdapter({
  baseUrl: 'https://api.themoviedb.org/3/movie/',
  params: {
    api_key: MOVIE_DB_KEY,
  },
});
