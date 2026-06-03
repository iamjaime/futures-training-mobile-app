import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import LearnScreen from '../screens/LearnScreen';
import GlossaryScreen from '../screens/GlossaryScreen';
import { useLanguage } from '../contexts/LanguageContext';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { t } = useLanguage();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: true,
          tabBarActiveTintColor: '#0ea5e9', // e.g. blue for active
          tabBarInactiveTintColor: 'gray',
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: t('nav.home', { default: 'Home' }) }} 
        />
        <Tab.Screen 
          name="Learn" 
          component={LearnScreen} 
          options={{ title: t('nav.learn', { default: 'Learn' }) }} 
        />
        <Tab.Screen 
          name="Glossary" 
          component={GlossaryScreen} 
          options={{ title: t('nav.glossary', { default: 'Glossary' }) }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
