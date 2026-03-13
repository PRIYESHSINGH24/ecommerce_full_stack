import { StatusBar } from 'expo-status-bar';

import './global.css';
import { StoreProvider } from './src/context/StoreContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <StoreProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </StoreProvider>
  );
}
