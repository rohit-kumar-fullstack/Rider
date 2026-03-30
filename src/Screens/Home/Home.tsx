import React, { memo } from 'react';
import { View } from 'react-native';
import HomeStyle from './HomeStyle';
import { useLocation } from '../../Hooks/useLocation';
import MapContainer from './Component/MapContainer';
import { Header } from '../../Component/Index';

const Home = () => {
  const location = useLocation();
  return (
    <View style={HomeStyle.container}>
      {/* <Header /> */}
      <MapContainer location={location} />
    </View>
  );
};

export default memo(Home);