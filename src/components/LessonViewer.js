import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { useLanguage } from '../contexts/LanguageContext';
import SimulatorQuizEngine from './simulator/SimulatorQuizEngine';
import { simulations } from '../data/simulations';

import {
  CandlestickAnatomyDiagram,
  CandleReversalDiagram,
  CandleExpansionDiagram,
  CandleConsolidationDiagram,
  LiquidityDiagram,
  HighResistanceLiquidityDiagram,
  FVGDiagram,
  InverseFVGDiagram,
  OrderBlockDiagram,
  BearishOrderBlockDiagram,
  BreakerBlockDiagram,
  RejectionBlockDiagram,
  BullishPremiumDiscountDiagram,
  BearishPremiumDiscountDiagram,
  OTEDiagram,
  DailyBiasReversalDiagram,
  DailyBiasExpansionDiagram,
  DailyBiasConsolidationDiagram,
  FourHourAsiaReversalDiagram,
  FourHourLondonReversalDiagram,
  FourHourProfile2Diagram,
  FourHourProfile3Diagram,
  TradingSessionsDiagram,
  TrendDiagram,
  RangeDiagram,
  BasicLiquidityDiagram,
  SMTDivergenceDiagram,
  BearishSMTDivergenceDiagram,
  SMTFVGFillsDiagram,
  CISDExamplesDiagram,
  BearishCISDExamplesDiagram,
  TimeframeAlignmentDiagram,
  STDvProjectionsDiagram,
  ExternalLiquidityDiagram,
  InternalLiquidityDiagram,
  KeyLevelDiagram,
} from './diagrams/TradingDiagrams';

const colorMap = {
  accent: { bg: 'rgba(79, 70, 229, 0.1)', border: 'rgba(79, 70, 229, 0.3)', text: '#a5b4fc', badge: '#4f46e5' },
  gold: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', text: '#fcd34d', badge: '#f59e0b' },
  emerald: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', text: '#6ee7b7', badge: '#10b981' },
  rose: { bg: 'rgba(244, 63, 94, 0.1)', border: 'rgba(244, 63, 94, 0.3)', text: '#fda4af', badge: '#f43f5e' },
};

const calloutStyles = {
  info: { icon: 'ℹ️', bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.3)', text: '#93c5fd', label: 'Key Insight' },
  tip: { icon: '💡', bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', text: '#fcd34d', label: 'Pro Tip' },
  key: { icon: '🔑', bg: 'rgba(168, 85, 247, 0.1)', border: 'rgba(168, 85, 247, 0.3)', text: '#d8b4fe', label: 'Remember This' },
};

const moduleDiagrams = {
  3: TradingSessionsDiagram,
  4: CandlestickAnatomyDiagram,
  8: FVGDiagram,
};

export default function LessonViewer({ 
  module, 
  onComplete, 
  isCompleted, 
  onClose, 
  onQuizToggle,
  onNext,
  nextModuleTitle,
  onUpdateScore
}) {
  const [passedSimulators, setPassedSimulators] = useState({});
  const [isTakingQuiz, setIsTakingQuiz] = useState(false);
  const { language, t } = useLanguage();
  
  useEffect(() => {
    if (onQuizToggle) onQuizToggle(isTakingQuiz);
  }, [isTakingQuiz, onQuizToggle]);

  const requiredSimulators = module.simulatorIds || [];
  const hasPassedAllSimulators = requiredSimulators.length === 0 || requiredSimulators.every(id => passedSimulators[id]);

  const colors = colorMap[module.color] || colorMap.accent;
  const callout = calloutStyles[module.content.callout?.type] || calloutStyles.info;
  const DiagramComponent = moduleDiagrams[module.id] || null;

  if (isTakingQuiz) {
    const scenarios = requiredSimulators.map(id => simulations.find(s => s.id === id));
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <SimulatorQuizEngine 
            scenarios={scenarios} 
            preserveOrder={module.preserveSimulatorOrder}
            hasNext={!!onNext}
            onQuizFinish={(score) => {
              if (onUpdateScore) onUpdateScore(module.id, score);
            }}
            onQuizComplete={(score) => {
              const passedState = {};
              requiredSimulators.forEach(id => passedState[id] = true);
              setPassedSimulators(passedState);
              setIsTakingQuiz(false);
              onComplete(score);
              if (onNext) {
                onNext();
              } else {
                onClose();
              }
            }}
            onCancel={() => setIsTakingQuiz(false)}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header Box */}
        <View style={[styles.headerBox, { backgroundColor: colors.bg, borderColor: colors.border }]}>
          <View style={styles.headerTop}>
            <View style={styles.headerTitleRow}>
              <View style={[styles.iconBox, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                <Text style={styles.iconText}>{module.icon}</Text>
              </View>
              <View style={styles.titleInfo}>
                <View style={styles.badgesRow}>
                  <Text style={[styles.moduleBadge, { color: colors.text }]}>
                    {t('lesson.module', { default: 'MODULE' })} {String(module.id).padStart(2, '0')}
                  </Text>
                  <View style={[styles.categoryBadge, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                    <Text style={[styles.categoryBadgeText, { color: colors.text }]}>{module.category}</Text>
                  </View>
                </View>
                <Text style={styles.mainTitle}>{module.title[language] || module.title.en || module.title}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.headline, { color: colors.text }]}>
            {module.content.headline[language] || module.content.headline.en || module.content.headline}
          </Text>
          <Text style={styles.summary}>
            {module.content.summary[language] || module.content.summary.en || module.content.summary}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.timeText}>⏱ {module.estimatedTime}</Text>
            {isCompleted && (
              <Text style={styles.completedText}>✓ {t('lesson.completed', { default: 'Completed' })}</Text>
            )}
            {isCompleted && requiredSimulators.length > 0 && (
              <TouchableOpacity onPress={() => setIsTakingQuiz(true)}>
                <Text style={styles.retakeText}>{t('lesson.retakeQuiz', { default: 'Retake Quiz' })}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Global Diagram */}
        {DiagramComponent && (
          <View style={styles.diagramWrapper}>
            <DiagramComponent />
          </View>
        )}

        {/* Key Points */}
        {!moduleDiagrams[module.id]?.toString().includes('LiquidityBoth') && (
          <View style={styles.keyPointsContainer}>
            {module.content.keyPoints.map((point, idx) => {
              const titleStr = typeof (point.title['en'] || point.title) === 'string' ? (point.title['en'] || point.title) : '';
              
              const renderDiagram = () => {
                if (module.id === 9 && titleStr.includes('External Liquidity')) return <ExternalLiquidityDiagram />;
                if (module.id === 9 && titleStr.includes('Internal Liquidity')) return <InternalLiquidityDiagram />;
                if (module.id === 8 && titleStr.includes('Inverse FVG')) return <InverseFVGDiagram />;
                if (module.id === 10 && titleStr.includes('Bullish Order Block')) return <OrderBlockDiagram />;
                if (module.id === 10 && titleStr.includes('Bearish Order Block')) return <BearishOrderBlockDiagram />;
                if (module.id === 11 && titleStr.includes('Premium Zone')) return <BearishPremiumDiscountDiagram />;
                if (module.id === 11 && titleStr.includes('Discount Zone')) return <BullishPremiumDiscountDiagram />;
                if (module.id === 11 && titleStr.includes('OTE')) return <OTEDiagram />;
                if (module.id === 12 && titleStr.includes('Breaker Block Meaning')) return <BreakerBlockDiagram />;
                if (module.id === 12 && titleStr.includes('Rejection Block Entries')) return <RejectionBlockDiagram />;
                
                if (module.id === 5) {
                  if (titleStr.includes('Reversal Candles')) return <CandleReversalDiagram />;
                  if (titleStr.includes('Expansion Candles')) return <CandleExpansionDiagram />;
                  if (titleStr.includes('Consolidation Candles')) return <CandleConsolidationDiagram />;
                }
                
                if (module.id === 6) {
                  if (titleStr.includes('Trend')) return <TrendDiagram />;
                  if (titleStr.includes('Range')) return <RangeDiagram />;
                  if (titleStr.includes('Liquidity')) return <BasicLiquidityDiagram />;
                }
                
                if (module.id === 17) {
                  const type = (titleStr.includes('High') || titleStr.includes('PWH') || titleStr.includes('PDH')) ? 'high' : (titleStr.includes('Low') || titleStr.includes('PWL') || titleStr.includes('PDL')) ? 'low' : 'open';
                  const color = type === 'high' ? '#ef4444' : type === 'low' ? '#10b981' : '#f59e0b';
                  return <KeyLevelDiagram levelName={point.title[language] || titleStr} type={type} color={color} />;
                }
                
                if (module.id === 7) {
                  if (titleStr === 'Low Resistance Liquidity') return <LiquidityDiagram />;
                  if (titleStr === 'High Resistance Liquidity') return <HighResistanceLiquidityDiagram />;
                }

                if (module.id === 13) {
                  if (titleStr.includes('Reversal Candles')) return <DailyBiasReversalDiagram />;
                  if (titleStr.includes('Expansion Candles')) return <DailyBiasExpansionDiagram />;
                  if (titleStr.includes('Consolidation Candles')) return <DailyBiasConsolidationDiagram />;
                }

                if (module.id === 14) {
                  if (titleStr.includes('Profile 1')) return <><FourHourAsiaReversalDiagram /><FourHourLondonReversalDiagram /></>;
                  if (titleStr.includes('Profile 2')) return <FourHourProfile2Diagram />;
                  if (titleStr.includes('Profile 3')) return <FourHourProfile3Diagram />;
                }

                if (module.id === 15) {
                  if (titleStr.includes('Bullish SMT')) return <SMTDivergenceDiagram />;
                  if (titleStr.includes('Bearish SMT')) return <BearishSMTDivergenceDiagram />;
                  if (titleStr.includes('SMT FVG Fills')) return <SMTFVGFillsDiagram />;
                }

                if (module.id === 16) {
                  // Only one diagram per module for simple mapping
                  if (titleStr.includes('What Is CISD')) return <CISDExamplesDiagram />;
                }

                if (module.id === 18 && titleStr.includes('Alignment Pairs')) return <TimeframeAlignmentDiagram />;
                if (module.id === 21 && titleStr.includes('How to Use It')) return <STDvProjectionsDiagram />;
                
                return null;
              };

              return (
                <View key={idx} style={styles.keyPointWrapper}>
                  <View style={styles.keyPointCard}>
                    <View style={styles.keyPointHeader}>
                      <View style={[styles.numberBadge, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                        <Text style={[styles.numberText, { color: colors.text }]}>{idx + 1}</Text>
                      </View>
                      <Text style={[styles.pointTitle, { color: colors.text }]}>
                        {point.title[language] || point.title.en || point.title}
                      </Text>
                    </View>
                    <View style={styles.pointBody}>
                      {((point.body[language] || point.body.en || point.body).split('\n')).map((line, lIdx) => (
                        <Text key={lIdx} style={styles.pointBodyText}>{line}</Text>
                      ))}
                    </View>
                  </View>
                  <View style={styles.inlineDiagramWrapper}>
                    {renderDiagram()}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Callout */}
        {module.content.callout && (
          <View style={[styles.calloutCard, { backgroundColor: callout.bg, borderColor: callout.border }]}>
            <View style={styles.calloutHeader}>
              <Text style={styles.calloutIcon}>{callout.icon}</Text>
              <View style={styles.calloutInfo}>
                <Text style={[styles.calloutLabel, { color: callout.text }]}>
                  {module.content.callout.label?.[language] || module.content.callout.label?.en || callout.label}
                </Text>
                <Text style={styles.calloutText}>
                  {module.content.callout.text[language] || module.content.callout.text.en || module.content.callout.text}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          {!isCompleted && requiredSimulators.length > 0 && !hasPassedAllSimulators ? (
            <TouchableOpacity style={[styles.actionBtn, styles.btnQuiz]} onPress={() => setIsTakingQuiz(true)}>
              <Text style={styles.btnTextWhite}>{t('lesson.takeQuiz', { default: 'Take Quiz' })}</Text>
            </TouchableOpacity>
          ) : !isCompleted ? (
            <TouchableOpacity style={[styles.actionBtn, styles.btnComplete]} onPress={() => onComplete()}>
              <Text style={styles.btnTextDark}>{t('lesson.markComplete', { default: 'Mark Complete' })}</Text>
            </TouchableOpacity>
          ) : onNext ? (
            <TouchableOpacity style={[styles.actionBtn, styles.btnNext]} onPress={onNext}>
              <Text style={styles.btnTextWhite}>{t('lesson.nextModule', { default: `Next: ${nextModuleTitle}` })}</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.actionBtn, styles.btnFinish]} onPress={onClose}>
              <Text style={styles.btnTextWhite}>{t('lesson.finish', { default: 'Finish' })}</Text>
            </TouchableOpacity>
          )}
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
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  headerBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 24,
  },
  titleInfo: {
    flex: 1,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  moduleBadge: {
    fontFamily: 'monospace',
    fontWeight: 'bold',
    fontSize: 10,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  mainTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: '#94a3b8',
  },
  headline: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  summary: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 16,
    gap: 12,
  },
  timeText: {
    color: '#64748b',
    fontSize: 12,
  },
  completedText: {
    color: '#34d399',
    fontSize: 12,
    fontWeight: '600',
  },
  retakeText: {
    color: '#818cf8',
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  diagramWrapper: {
    marginBottom: 24,
  },
  keyPointsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  keyPointWrapper: {
    marginBottom: 8,
  },
  keyPointCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
  },
  keyPointHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  numberBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  pointTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  pointBody: {
    paddingLeft: 40,
  },
  pointBodyText: {
    color: '#cbd5e1',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 8,
  },
  inlineDiagramWrapper: {
    marginTop: 16,
  },
  calloutCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
  },
  calloutHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  calloutIcon: {
    fontSize: 24,
  },
  calloutInfo: {
    flex: 1,
  },
  calloutLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  calloutText: {
    color: '#e2e8f0',
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  actionsContainer: {
    marginTop: 8,
  },
  actionBtn: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  btnQuiz: {
    backgroundColor: '#4f46e5',
  },
  btnComplete: {
    backgroundColor: '#10b981',
  },
  btnNext: {
    backgroundColor: '#4f46e5',
  },
  btnFinish: {
    backgroundColor: '#6366f1',
  },
  btnTextWhite: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
  },
  btnTextDark: {
    color: '#0f172a',
    fontWeight: '900',
    fontSize: 16,
  },
});
