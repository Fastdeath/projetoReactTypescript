import { registerRootComponent } from 'expo';
import 'react-native-url-polyfill/auto'; // <-- mais limpo e compatível

import { Home } from './src/app/Home';

registerRootComponent(Home);