import React from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
} from 'react-native';
import {Movie} from '../../../core/entities/movie.entity';
import {FlatList} from 'react-native-gesture-handler';
import MoviePoster from './MoviePoster';
interface Props {
  movies: Movie[];
  title?: string;
  loadNextPage?: () => void;
}
export const HorizontalCarousel = ({movies, title, loadNextPage}: Props) => {
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const {contentOffset, layoutMeasurement, contentSize} = event.nativeEvent;
    const isEndReached =
      contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;
    if (!isEndReached) {
      return;
    }
    loadNextPage && loadNextPage();
  };
  return (
    <View style={{height: title ? 260 : 220}}>
      {title && (
        <Text
          style={{
            fontSize: 30,
            fontWeight: '100',
            marginLeft: 20,
            color: '#fff',
          }}>
          {title}
        </Text>
      )}
      <FlatList
        style={{paddingTop: 12}}
        data={movies}
        renderItem={({item}) => (
          <MoviePoster movie={item} width={140} height={200} />
        )}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
      />
    </View>
  );
};
