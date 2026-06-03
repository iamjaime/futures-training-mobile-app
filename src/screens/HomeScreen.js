import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import AdBanner from '../components/AdBanner';

export default function HomeScreen({ navigation }) {
  const { t, language, toggleLanguage } = useLanguage();

  const handleStartLearning = () => {
    navigation.navigate('Learn');
  };

  const phases = [
    { phase: '01', name: { en: 'Foundations', es: 'Fundamentos' }, modules: { en: '3 modules', es: '3 módulos' }, icon: '🏗️' },
    { phase: '02', name: { en: 'Price Action', es: 'Acción del Precio' }, modules: { en: '3 modules', es: '3 módulos' }, icon: '📉' },
    { phase: '03', name: { en: 'Smart Money Concepts', es: 'Conceptos de Dinero Inteligente' }, modules: { en: '6 modules', es: '6 módulos' }, icon: '🧠' },
    { phase: '04', name: { en: 'Planning & Execution', es: 'Planificación y Ejecución' }, modules: { en: '5 modules', es: '5 módulos' }, icon: '⚡' },
    { phase: '05', name: { en: 'Execution Models', es: 'Modelos de Ejecución' }, modules: { en: '3 modules', es: '3 módulos' }, icon: '🚀' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Top Actions Row */}
        <View style={styles.topActions}>
          <TouchableOpacity style={styles.langToggle} onPress={toggleLanguage}>
            <Text style={styles.langToggleText}>{language === 'en' ? '🌎 EN' : '🌎 ES'}</Text>
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>{t('home.blueprint', { default: 'The Blueprint' })}</Text>
          </View>
          <Text style={styles.titleMain}>{t('home.masterFutures', { default: 'Master Futures' })}</Text>
          <Text style={styles.titleSub}>{t('home.trading', { default: 'Trading' })}</Text>
          <Text style={styles.subtitle}>
            {t('home.subtitle', { default: 'Learn the exact concepts, frameworks, and strategies to navigate the futures market with confidence.' })}
          </Text>
        </View>

        {/* Feature Cards */}
        <View style={styles.featuresContainer}>
          <TouchableOpacity style={styles.featureCard} onPress={() => navigation.navigate('Learn')}>
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureTitle}>{t('home.features.modulesTitle', { default: 'Interactive Modules' })}</Text>
            <Text style={styles.featureDesc}>{t('home.features.modulesDesc', { default: 'Learn step by step' })}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureCard} onPress={() => navigation.navigate('Glossary')}>
            <Text style={styles.featureIcon}>📖</Text>
            <Text style={styles.featureTitle}>{t('home.features.glossaryTitle', { default: 'Trading Glossary' })}</Text>
            <Text style={styles.featureDesc}>{t('home.features.glossaryDesc', { default: 'Definitions and concepts' })}</Text>
          </TouchableOpacity>
        </View>

        {/* Learning Path */}
        <View style={styles.pathContainer}>
          <Text style={styles.pathTitle}>{t('home.learningPath', { default: 'Learning Path' })}</Text>
          <Text style={styles.pathDesc}>{t('home.phasesDesc', { default: 'Follow the steps to mastery' })}</Text>
          
          {phases.map((phase, idx) => (
            <TouchableOpacity key={idx} style={styles.phaseItem} onPress={() => navigation.navigate('Learn')}>
              <Text style={styles.phaseNumber}>{phase.phase}</Text>
              <Text style={styles.phaseIcon}>{phase.icon}</Text>
              <View style={styles.phaseTextContainer}>
                <Text style={styles.phaseName}>{phase.name[language] || phase.name.en}</Text>
                <Text style={styles.phaseModules}>{phase.modules[language] || phase.modules.en}</Text>
              </View>
              <Text style={styles.phaseArrow}>→</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.ctaButton} onPress={handleStartLearning}>
            <Text style={styles.ctaButtonText}>{t('home.beginCourse', { default: 'Begin Course' })}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sticky Banner Ad at the bottom */}
      <AdBanner />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a', // Dark theme background
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  topActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  langToggle: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  langToggleText: {
    color: '#94a3b8',
    fontWeight: 'bold',
    fontSize: 12,
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: 30,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
    marginBottom: 20,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#818cf8',
    marginRight: 8,
  },
  badgeText: {
    color: '#818cf8',
    fontSize: 12,
    fontWeight: '600',
  },
  titleMain: {
    fontSize: 36,
    fontWeight: '900',
    color: '#818cf8',
    textAlign: 'center',
  },
  titleSub: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: '90%',
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  featureCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  featureIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  featureTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  featureDesc: {
    color: '#94a3b8',
    fontSize: 12,
  },
  pathContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  pathTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  pathDesc: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 20,
  },
  phaseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  phaseNumber: {
    color: '#64748b',
    fontFamily: 'monospace',
    fontSize: 12,
    width: 24,
  },
  phaseIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  phaseTextContainer: {
    flex: 1,
  },
  phaseName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  phaseModules: {
    color: '#64748b',
    fontSize: 12,
  },
  phaseArrow: {
    color: '#64748b',
    fontSize: 16,
  },
  ctaButton: {
    backgroundColor: '#4f46e5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
