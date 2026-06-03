import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';

const colorMap = {
  accent: { bg: 'rgba(79, 70, 229, 0.1)', border: 'rgba(79, 70, 229, 0.3)', text: '#a5b4fc', badge: '#4f46e5' },
  gold: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', text: '#fcd34d', badge: '#f59e0b' },
  emerald: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', text: '#6ee7b7', badge: '#10b981' },
  rose: { bg: 'rgba(244, 63, 94, 0.1)', border: 'rgba(244, 63, 94, 0.3)', text: '#fda4af', badge: '#f43f5e' },
};

export default function ModuleCard({ module, isCompleted, isLocked, onClick }) {
  const { language, t } = useLanguage();
  const colors = colorMap[module.color] || colorMap.accent;

  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        isLocked && styles.cardLocked
      ]} 
      onPress={onClick}
      disabled={isLocked}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <View style={[styles.iconBox, { backgroundColor: colors.bg, borderColor: colors.border }]}>
            <Text style={styles.iconText}>{module.icon}</Text>
          </View>
        </View>
        <View style={styles.badges}>
          <Text style={[styles.moduleBadge, { color: colors.text }]}>
            {t('lesson.module', { default: 'MODULE' })} {String(module.id).padStart(2, '0')}
          </Text>
          {isCompleted ? (
            <View style={styles.completedBadge}>
              <Text style={styles.completedBadgeText}>✓</Text>
            </View>
          ) : isLocked ? (
            <View style={styles.lockedBadge}>
              <Text style={styles.lockedBadgeText}>🔒</Text>
            </View>
          ) : null}
        </View>
      </View>

      <Text style={[styles.title, isLocked && styles.textLocked]}>
        {module.title[language] || module.title.en || module.title}
      </Text>
      
      <Text style={[styles.summary, isLocked && styles.textLocked]} numberOfLines={2}>
        {module.content.summary[language] || module.content.summary.en || module.content.summary}
      </Text>

      <View style={styles.footer}>
        <View style={[styles.categoryBadge, { backgroundColor: colors.bg, borderColor: colors.border }]}>
          <Text style={[styles.categoryBadgeText, { color: colors.text }]}>{module.category}</Text>
        </View>
        <Text style={styles.timeText}>⏱ {module.estimatedTime}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    marginBottom: 16,
  },
  cardLocked: {
    opacity: 0.5,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  badges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  moduleBadge: {
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: 10,
  },
  completedBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#10b981',
  },
  completedBadgeText: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: 'bold',
  },
  lockedBadge: {
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#475569',
  },
  lockedBadgeText: {
    fontSize: 10,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  summary: {
    color: '#94a3b8',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  textLocked: {
    color: '#64748b',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
    paddingTop: 12,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  timeText: {
    color: '#64748b',
    fontSize: 12,
  },
});
