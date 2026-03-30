/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PerformanceObserver } from 'react-native-performance';

if (__DEV__) {
  const observer = new PerformanceObserver((list) => {
    const entries = list.getEntries();

    entries.forEach((entry) => {
      console.log(
        `[PERF] ${entry.name} - ${entry.duration.toFixed(2)} ms`
      );
    });
  });

  observer.observe({ entryTypes: ['measure'] });
}
const Root = () => (
  <SafeAreaProvider>
    <App />
  </SafeAreaProvider>
);

AppRegistry.registerComponent(appName, () => Root);
