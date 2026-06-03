import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { modules, categories } from '../data/modules';
import ModuleCard from '../components/ModuleCard';
import LessonViewer from '../components/LessonViewer';

export default function LearnScreen() {
  const { t, language } = useLanguage();
  const { progress, stats, handleCompleteModule: completeModule, handleResetProgress: resetProgress } = useProgress();
  
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isTakingQuiz, setIsTakingQuiz] = useState(false);

  const activeModule = activeModuleId ? modules.find(m => m.id === activeModuleId) : null;

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalModules = modules.length;
  const progressPercent = Math.round((completedCount / totalModules) * 100);

  const allCategories = ['All', ...categories.map((c) => c.name.en || c.name)];

  const filteredModules = activeCategory === 'All'
    ? modules
    : modules.filter((m) => m.category === activeCategory);

  const handleOpenModule = (mod) => {
    const isLocked = mod.id > 1 && !progress[mod.id - 1];
    if (isLocked) return;
    setActiveModuleId(mod.id);
  };

  const handleCloseModule = () => {
    setActiveModuleId(null);
  };

  const handleCompleteModule = (score) => {
    const finalScore = typeof score === 'number' ? score : 100;
    if (activeModule) {
      completeModule(activeModule.id, finalScore);
    }
  };

  const handleUpdateScore = (moduleId, score) => {
    // optional logic if we want to update partial score without completing
  };

  const handleNextModule = () => {
    if (!activeModule) return;
    const currentIdx = modules.findIndex((m) => m.id === activeModule.id);
    if (currentIdx < modules.length - 1) {
      setActiveModuleId(modules[currentIdx + 1].id);
    }
  };

  if (activeModule) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0f172a' }}>
        <LessonViewer
          module={activeModule}
          onComplete={handleCompleteModule}
          isCompleted={!!progress[activeModule.id]}
          onClose={handleCloseModule}
          onQuizToggle={setIsTakingQuiz}
          onNext={activeModule.id < totalModules && progress[activeModule.id] ? handleNextModule : null}
          nextModuleTitle={activeModule.id < totalModules ? (modules[activeModule.id]?.title[language] || modules[activeModule.id]?.title.en || modules[activeModule.id]?.title) : null}
          onUpdateScore={handleUpdateScore}
        />
      </View>
    );
  }

  // Course Completion Screen
  if (completedCount === totalModules) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.completionCard}>
            <Text style={styles.completionEmoji}>🏆</Text>
            <Text style={styles.completionTitle}>{t('learn.blueprintComplete', { default: 'Course Complete!' })}</Text>
            <Text style={styles.completionDesc}>
              {t('learn.blueprintCompleteDesc', { default: 'You have mastered all modules in the course.' })}
            </Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statLabel}>{t('learn.modulesCompletedStats', { default: 'Completed' })}</Text>
                <Text style={styles.statValue}>{completedCount}/{totalModules}</Text>
              </View>
              <View style={[styles.statBox, styles.statBoxPrimary]}>
                <Text style={styles.statLabelPrimary}>{t('learn.overallAverage', { default: 'Average Score' })}</Text>
                <Text style={styles.statValuePrimary}>
                  {Object.values(stats || {}).length ? Math.round(Object.values(stats || {}).reduce((a, b) => a + b, 0) / Object.values(stats || {}).length) : '--'}%
                </Text>
              </View>
            </View>

            <View style={styles.scoresList}>
              <Text style={styles.scoresTitle}>{t('learn.moduleScores', { default: 'Module Scores' })}</Text>
              {modules.map((mod) => {
                const score = stats?.[mod.id];
                const hasScore = score !== undefined;
                return (
                  <TouchableOpacity key={mod.id} style={styles.scoreRow} onPress={() => handleOpenModule(mod)}>
                    <Text style={styles.scoreRowName} numberOfLines={1}>
                      {mod.id}. {mod.title[language] || mod.title.en || mod.title}
                    </Text>
                    <Text style={[
                      styles.scoreRowValue,
                      !hasScore ? {color: '#64748b'} : score === 100 ? {color: '#34d399'} : score >= 75 ? {color: '#fbbf24'} : {color: '#f87171'}
                    ]}>
                      {hasScore ? `${score}%` : '--%'}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity 
              style={styles.resetBtn} 
              onPress={() => resetProgress()}
            >
              <Text style={styles.resetBtnText}>{t('learn.resetProgress', { default: 'Reset Progress' })}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.header}>
          <Text style={styles.title}>{t('learn.title', { default: 'Learn' })}</Text>
          <Text style={styles.subtitle}>{t('learn.subtitle', { default: 'Master the concepts' })}</Text>

          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>
                {completedCount} / {totalModules} {t('learn.modulesCompletedText', { default: 'completed' })}
              </Text>
              <Text style={styles.progressPercent}>{progressPercent}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
            </View>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {allCategories.map((cat) => {
            const catNameDisplay = cat === 'All' ? t('learn.allModules', { default: 'All' }) : (categories.find(c => (c.name.en || c.name) === cat)?.name[language] || cat);
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryBtn, activeCategory === cat && styles.categoryBtnActive]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>
                  {catNameDisplay}
                </Text>
              </TouchableOpacity>
            );
          })}
          <View style={{ width: 20 }} />
        </ScrollView>

        <View style={styles.grid}>
          {filteredModules.map((mod) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              isCompleted={!!progress[mod.id]}
              isLocked={mod.id > 1 && !progress[mod.id - 1]}
              onClick={() => handleOpenModule(mod)}
            />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
  },
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressText: {
    color: '#cbd5e1',
    fontSize: 14,
    fontWeight: '500',
  },
  progressPercent: {
    color: '#818cf8',
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#818cf8',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  categoryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  categoryBtnActive: {
    backgroundColor: '#4f46e5',
    borderColor: '#4f46e5',
  },
  categoryText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  grid: {
    paddingHorizontal: 20,
  },

  // Completion Styles
  completionCard: {
    margin: 20,
    padding: 24,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
    alignItems: 'center',
  },
  completionEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  completionDesc: {
    color: '#94a3b8',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  statValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
  },
  statBoxPrimary: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  statLabelPrimary: {
    color: '#818cf8',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statValuePrimary: {
    color: '#a5b4fc',
    fontSize: 28,
    fontWeight: '900',
  },
  scoresList: {
    width: '100%',
    marginBottom: 32,
  },
  scoresTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    marginBottom: 8,
  },
  scoreRowName: {
    color: '#cbd5e1',
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  scoreRowValue: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  resetBtn: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    borderRadius: 12,
  },
  resetBtnText: {
    color: '#fb7185',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
