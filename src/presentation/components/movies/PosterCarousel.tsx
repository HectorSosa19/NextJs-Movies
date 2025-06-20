import React from 'react';
import {Text, View} from 'react-native';
import {Movie} from '../../../core/entities/movie.entity';
import {ScrollView} from 'react-native-gesture-handler';
import MoviePoster from './MoviePoster';

interface Props {
  movies: Movie[];
  height?: number;
  title?: string;
}
const PosterCarousel = ({movies, height = 440, title}: Props) => {
  return (
    <View>
      {title && (
        <Text
          style={{
            fontSize: 30,
            fontWeight: '100',
            marginLeft: 20,
            marginTop: 10,
            marginBottom: 20,
            color: '#fff',
          }}>
          {title}
        </Text>
      )}
      <View style={{height}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {movies.map(movies => (
            <MoviePoster movie={movies} key={movies.id} />
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default PosterCarousel;
