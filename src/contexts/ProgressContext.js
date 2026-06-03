import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProgressContext = createContext();

const STORAGE_KEY = 'futures_progress';
const STATS_KEY = 'futures_stats';
const ONBOARDED_KEY = 'futures_onboarded';

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState({});
  const [stats, setStats] = useState({});
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedProgress = await AsyncStorage.getItem(STORAGE_KEY);
        const savedStats = await AsyncStorage.getItem(STATS_KEY);
        const savedOnboarded = await AsyncStorage.getItem(ONBOARDED_KEY);
        
        if (savedProgress) setProgress(JSON.parse(savedProgress));
        if (savedStats) setStats(JSON.parse(savedStats));
        if (savedOnboarded === 'true') setHasOnboarded(true);
      } catch (e) {
        console.error('Failed to load progress', e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadData();
  }, []);

  const handleCompleteModule = async (moduleId, score = 100) => {
    const newProgress = { ...progress, [moduleId]: true };
    const newStats = { ...stats, [moduleId]: Math.max(stats[moduleId] || 0, score) };
    
    setProgress(newProgress);
    setStats(newStats);
    
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
    } catch (e) {}
  };

  const handleUpdateScore = async (moduleId, score) => {
    const newStats = { ...stats, [moduleId]: Math.max(stats[moduleId] || 0, score) };
    setStats(newStats);
    try {
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(newStats));
    } catch (e) {}
  };

  const handleResetProgress = async () => {
    setProgress({});
    setStats({});
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      await AsyncStorage.removeItem(STATS_KEY);
    } catch (e) {}
  };

  const handleCompleteOnboarding = async () => {
    setHasOnboarded(true);
    try {
      await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
    } catch (e) {}
  };

  if (!isLoaded) return null;

  return (
    <ProgressContext.Provider value={{
      progress, stats, hasOnboarded,
      handleCompleteModule, handleUpdateScore, handleResetProgress, handleCompleteOnboarding
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
