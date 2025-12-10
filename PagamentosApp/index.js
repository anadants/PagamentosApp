import { registerRootComponent } from 'expo';
import App from './App';

// O Expo usa registerRootComponent para garantir que o app funcione com Web, Android e iOS
registerRootComponent(App);
