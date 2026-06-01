import 'react-native-gesture-handler';

import { AppProviders } from './src/app/AppProviders';
import { RootNavigator } from './src/navigation/RootNavigator';

/** Renders the FlowFinance provider and navigation roots. */
export default function App() {
  return <AppProviders><RootNavigator /></AppProviders>;
}
