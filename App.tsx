import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import AppScreen from './src/components/AppScreen';
import Theme from './src/theme/theme';

export default function App() {
  return (
    <AppScreen>

            <StatusBar
                style="light"
                backgroundColor={Theme.colors.background}
            />

            <Text
                style={{
                    color: Theme.colors.text
                }}
            >
                Casa de Cambio 🚀
            </Text>

        </AppScreen>
  );
}


