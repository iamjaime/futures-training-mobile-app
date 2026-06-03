import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { ProgressProvider } from './src/contexts/ProgressContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <ProgressProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </ProgressProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
