import React, { useRef } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LogBox, StatusBar, View } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { persistor, store } from './src/Redux/Store';
import Routes from './src/Navigation/Routes';
import { NavigationContainer } from '@react-navigation/native';
import colors from './src/Constant/Color';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import performance from 'react-native-performance';
import { navigationRef } from './src/Navigation/NavigationService';
LogBox.ignoreAllLogs(true);

const App = () => {
  const queryClient = new QueryClient();
  const insets = useSafeAreaInsets()
  const routeNameRef = useRef<string | undefined>(undefined);
  const startTimeRef = useRef<number>(0);
  return (
     <NavigationContainer
      // ref={navigationRef}

      // onReady={() => {
      //   routeNameRef.current = navigationRef.getCurrentRoute()?.name;

      //   // start first screen timer
      //   startTimeRef.current = performance.now();

      //   performance.mark(`${routeNameRef.current}-start`);
      // }}

      // onStateChange={() => {
      //   const previousRoute = routeNameRef.current;
      //   const currentRoute = navigationRef.getCurrentRoute()?.name;

      //   if (!currentRoute) return;

      //   // measure previous screen
      //   if (previousRoute) {
      //     performance.mark(`${previousRoute}-end`);

      //     performance.measure(
      //       previousRoute,
      //       `${previousRoute}-start`,
      //       `${previousRoute}-end`
      //     );
      //   }

      //   // start new screen timer
      //   performance.mark(`${currentRoute}-start`);
      //   startTimeRef.current = performance.now();

      //   routeNameRef.current = currentRoute;
      // }}
    >
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <AlertNotificationRoot>
            <Provider store={store}>
              <PaperProvider>
                <PersistGate persistor={persistor}>
                  <View style={{ flex: 1, backgroundColor: colors.white, paddingBottom: insets.bottom }}>
                    <StatusBar barStyle="dark-content" />
                    <Routes />
                  </View>
                </PersistGate>
              </PaperProvider>
            </Provider>
          </AlertNotificationRoot>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </NavigationContainer>
  );
};

export default App;
