import React, { memo, useEffect, useRef, useState, useCallback } from 'react';
import { View, ActivityIndicator, Image, Text, Pressable } from 'react-native';
import MapView, { Marker, Callout, AnimatedRegion } from 'react-native-maps';
import HomeStyle from '../HomeStyle';
import colors from '../../../Constant/Color';
import { useUsers } from '../../../Service/getDriver';
import { TLocation } from '../types';
import { Car, ChevronRight, MapPin, Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import NavigationString from '../../../Constant/NavigationString';
import NetInfo from '@react-native-community/netinfo';
import useConnectivity from '../../../Hooks/useConnectivity';
import UserSearchModal from './SearchUser';
import { Header } from '../../../Component/Index';
import { useSelector } from 'react-redux';
type Props = {
  location: TLocation | null;
};

const DriverMarker = memo(({ driver, onSelect }: { driver: any; onSelect: (d: any) => void }) => {
  return (
    <Marker.Animated
      key={driver.login.uuid}
      coordinate={driver.coords}
      onPress={() => onSelect(driver)}
    >
      <View
        style={{
          width: 50,
          height: 50,
          backgroundColor: colors.darkGray,
          borderRadius: 15,
          padding: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Image
          source={{ uri: driver.picture.thumbnail }}
          style={{ width: 40, height: 40, borderRadius: 15 }}
        />
      </View>

      <Callout tooltip>
        <View style={HomeStyle.calloutCard}>
          <Text style={HomeStyle.name} numberOfLines={1}>
            {driver.name.first} {driver.name.last}
          </Text>
          <View style={HomeStyle.row}>
            <Car size={14} color="#666" />
            <Text style={HomeStyle.email}> Sedan</Text>
          </View>
          <View style={HomeStyle.row}>
            <MapPin size={14} color="#666" />
            <Text style={HomeStyle.email}>20 km</Text>
          </View>
          <View style={HomeStyle.row}>
            <Star size={14} color="#FFD700" fill="#FFD700" />
            <Text style={HomeStyle.email}> {(Math.random() * 2 + 3).toFixed(1)}</Text>
          </View>
        </View>
      </Callout>
    </Marker.Animated>
  );
});

const MapContainer = ({ location }: Props) => {
  const mapRef = useRef<MapView>(null);
  const hasAnimated = useRef(false);
  const Navigation = useNavigation<any>();
  const { isConnected, type } = useConnectivity();
  const users = useSelector((state: any) => state.users.users);
  const { loading } = useUsers(10, 'IN');
  const [selectedDriver, setSelectedDriver] = useState<any>(null);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const onSelectDriver = useCallback((driver: any) => {
    setSelectedDriver(driver);
  }, []);

  useEffect(() => {
    if (location && users.length && drivers.length === 0) {
      const initialDrivers = users.map((user: any) => ({
        ...user,
        coords: new AnimatedRegion({
          latitude: location.coords.latitude + (Math.random() - 0.5) * 0.02,
          longitude: location.coords.longitude + (Math.random() - 0.5) * 0.02,
          latitudeDelta: 0,
          longitudeDelta: 0,
        }),
      }));
      setDrivers(initialDrivers);
    }
  }, [users, location]);

  useEffect(() => {
    if (location && mapRef.current && !hasAnimated.current) {
      hasAnimated.current = true;
      mapRef.current.animateCamera({ center: location.coords, zoom: 16 }, { duration: 1000 });
    }
  }, [location]);

  useEffect(() => {
    if (!drivers.length) return;

    const interval = setInterval(() => {
      drivers.forEach(driver => {
        const newLat = driver.coords.latitude._value + (Math.random() - 0.5) * 0.002;
        const newLng = driver.coords.longitude._value + (Math.random() - 0.5) * 0.002;

        driver.coords.timing({
          latitude: newLat,
          longitude: newLng,
          duration: 2500,
          useNativeDriver: false,
        }).start();
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [drivers]);

  return (
    <View style={{ flex: 1 }}>
      <Header setModalVisible={setModalVisible} modalVisible={modalVisible} />
      {modalVisible && (
        <UserSearchModal
          users={users}
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />
      )}
      <MapView
        ref={mapRef}
        style={HomeStyle.map}
        initialRegion={{
          latitude: location ? location.coords.latitude : 27.1767,
          longitude: location ? location.coords.longitude : 78.0081,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        loadingEnabled
        mapType="terrain"
        showsUserLocation
        showsMyLocationButton
      >
        {drivers.map(driver => (
          <DriverMarker key={driver.login.uuid} driver={driver} onSelect={onSelectDriver} />
        ))}
      </MapView>

      {selectedDriver && (
        <Pressable
          style={HomeStyle.bottomCard}
          onPress={() => Navigation.navigate(NavigationString.DriverDetail, { driver: selectedDriver })}
        >
          <View
            style={{
              width: 50,
              height: 50,
              backgroundColor: colors.lightText,
              borderRadius: 15,
              padding: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: selectedDriver.picture.thumbnail }}
              style={{ width: 40, height: 40, borderRadius: 15 }}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              flex: 1,
              marginLeft: 10,
            }}
          >
            <View style={{ paddingLeft: 10 }}>
              <Text style={HomeStyle.name}>
                {selectedDriver.name.first} {selectedDriver.name.last}
              </Text>
              <Text style={HomeStyle.email}>{selectedDriver.email}</Text>
            </View>
            <ChevronRight size={24} color="#000" />
          </View>
        </Pressable>
      )}

      {(loading || !location) && (
        <View style={HomeStyle.loader}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}
    </View>
  );
};

export default memo(MapContainer);