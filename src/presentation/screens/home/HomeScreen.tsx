import React from 'react';
import {Text, View} from 'react-native';
import {useMovies} from '../../hooks/useMovies';
import {ScrollView} from 'react-native-gesture-handler';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import PosterCarousel from '../../components/movies/PosterCarousel';
import {HorizontalCarousel} from '../../components/movies/HorizontalCarousel';

const HomeScreen = () => {
  const {top} = useSafeAreaInsets();
  const {isLoading, nowPlaying, popular, topRated, upComing} = useMovies();
  // if (isLoading) {
  //   return <Text>Cargando...</Text>;
  // }
  return (
    <ScrollView style={{backgroundColor: '#070B14'}}>
      <View
        style={{
          marginTop: top + 20,
          paddingBottom: 30,
        }}>
        <PosterCarousel title={'Movies'} movies={nowPlaying} />
        <HorizontalCarousel
          loadNextPage={() => console.log('fin ')}
          title={'Populars'}
          movies={popular}
        />
        <HorizontalCarousel title={'Top Rated'} movies={topRated} />
        <HorizontalCarousel title={'Coming Soon'} movies={upComing} />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
