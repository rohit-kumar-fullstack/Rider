import { useEffect, useRef, useState, useCallback } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { TLocation, TLocationError } from '../Screens/Home/types';
import { requestSinglePermission } from '../Permission';

export const useLocation = () => {
  const [location, setLocation] = useState<TLocation | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const handleLocation = useCallback((position: TLocation) => {
    setLocation(position);
  }, []);

  const handleError = useCallback((error: TLocationError) => {
    console.log('Location Error:', error);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      const granted = await requestSinglePermission('ACCESS_FINE_LOCATION');

      if (granted && isMounted) {
        watchIdRef.current = Geolocation.watchPosition(
          handleLocation,
          handleError,
          {
            enableHighAccuracy: true,
            distanceFilter: 10,
            interval: 5000,
            fastestInterval: 2000,
          }
        );
      }
    };

    init();

    return () => {
      isMounted = false;
      if (watchIdRef.current !== null) {
        Geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [handleLocation, handleError]);

  return location;
};