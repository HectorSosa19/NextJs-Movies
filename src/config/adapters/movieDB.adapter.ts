import {AxiosAdapter} from './http/axios.adapter';

export const movieDbFetcher = new AxiosAdapter({
  baseUrl: 'https://api.themoviedb.org/3/movie/',
  params: {
    api_key: '3300c4eb7770a8ecf1b425565010fdb7',
  },
});
