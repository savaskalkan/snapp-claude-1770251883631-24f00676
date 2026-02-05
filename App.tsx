import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppTheme } from './theme/AppTheme';

// Import screens
import CounterPage from './screens/CounterPage';
import ResetPage from './screens/ResetPage';

// Create Stack Navigator
const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Counter"
          screenOptions={{
            headerStyle: {
              backgroundColor: AppTheme.colors.surface,
            },
            headerTintColor: AppTheme.colors.primary,
            headerTitleStyle: {
              fontWeight: '600',
            },
            headerShadowVisible: true,
            animation: 'slide_from_right',
            contentStyle: {
              backgroundColor: AppTheme.colors.background,
            },
          }}
        >
          <Stack.Screen
            name="Counter"
            component={CounterPage}
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="Reset"
            component={ResetPage}
            options={{
              presentation: 'modal',
              headerShown: false,
              animation: 'fade',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
