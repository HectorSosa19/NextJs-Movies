import React from 'react';
import {Text, View} from 'react-native';
import {Movie} from '../../../core/entities/movie.entity';

interface Props {
  height?: number;
  width?: number;
  movies: Movie;
}
export const DetailsScreen = () => {
  return (
    <View>
      <Text>DetailsScreen</Text>
    </View>
  );
};

export default DetailsScreen;
