import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

type ConnectionStatus = {
  isConnected: boolean;
  type?: 'wifi' | 'cellular' | 'none' | 'unknown';
};

const useConnectivity = (): ConnectionStatus => {
  const [connection, setConnection] = useState<ConnectionStatus>({
    isConnected: true,
    type: 'unknown',
  });

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setConnection({
        isConnected: !!(state.isConnected && state.isInternetReachable)
      });
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return connection;
};

export default useConnectivity;