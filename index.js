/**
 * @format
 */

import 'react-native-gesture-handler';   // MUST be first
import 'react-native-reanimated';        // REQUIRED for reanimated

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);