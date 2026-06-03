import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import LearnScreen from '../screens/LearnScreen';
import GlossaryScreen from '../screens/GlossaryScreen';
import { useLanguage } from '../contexts/LanguageContext';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { t } = useLanguage();

  return (
    <NavigationContainer theme={DarkTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          headerStyle: {
            backgroundColor: '#0f172a', // slate-900
            borderBottomWidth: 1,
            borderBottomColor: '#1e293b', // slate-800
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#f8fafc', // slate-50
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            paddingBottom: 4,
          },
          tabBarStyle: {
            backgroundColor: '#0f172a',
            borderTopWidth: 1,
            borderTopColor: '#1e293b',
            paddingTop: 8,
            minHeight: 65,
          },
          tabBarActiveTintColor: '#38bdf8', // sky-400
          tabBarInactiveTintColor: '#64748b', // slate-500
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Learn') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Glossary') {
              iconName = focused ? 'library' : 'library-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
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
