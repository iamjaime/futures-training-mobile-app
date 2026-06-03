import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
import ChartSimulator from './ChartSimulator';
import MultipleChoiceSimulator from './MultipleChoiceSimulator';
import { useLanguage } from '../../contexts/LanguageContext';

export default function SimulatorQuizEngine({ scenarios, preserveOrder, onQuizComplete, onCancel, hasNext, onQuizFinish }) {
  const { language } = useLanguage();
  
  const shuffledScenarios = useMemo(() => {
    if (preserveOrder) {
      return [...(scenarios || [])];
    }
    const shuffled = [...(scenarios || [])];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [scenarios, preserveOrder]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState(shuffledScenarios.map(() => 100));
  const [isFinished, setIsFinished] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);
  const animatedScore = useRef(new Animated.Value(0)).current;
  
  const currentScenario = shuffledScenarios[currentIndex];

  const handleFail = () => {
    setScores(prev => {
      const newScores = [...prev];
      newScores[currentIndex] = Math.max(0, newScores[currentIndex] - 25);
      return newScores;
    });
  };

  const handlePass = () => {
    setShowNextButton(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 < shuffledScenarios.length) {
      setCurrentIndex(prev => prev + 1);
      setShowNextButton(false);
    } else {
      setIsFinished(true);
    }
  };

  // Results calculation
  const totalScore = scores.reduce((a, b) => a + b, 0);
  const averageScore = Math.round(totalScore / shuffledScenarios.length);
  const passed = averageScore >= 60;

  useEffect(() => {
    if (isFinished) {
      if (onQuizFinish) {
        onQuizFinish(averageScore);
      }
      animatedScore.setValue(0);
      setDisplayScore(0);
      
      const listenerId = animatedScore.addListener(({ value }) => {
        setDisplayScore(Math.round(value));
      });

      Animated.timing(animatedScore, {
        toValue: averageScore,
        duration: 1500,
        useNativeDriver: false,
      }).start();
      
      return () => {
        animatedScore.removeListener(listenerId);
      };
    }
  }, [isFinished, averageScore]);

  if (isFinished) {
    return (
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsTitle}>
          {language === 'en' ? 'Quiz Results' : 'Resultados de la Prueba'}
        </Text>
        
        <View style={styles.scoreCircleContainer}>
          <Svg width={140} height={140} viewBox="0 0 140 140">
            <Circle
              cx={70}
              cy={70}
              r={60}
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth={10}
              fill="transparent"
            />
            <AnimatedCircle
              cx={70}
              cy={70}
              r={60}
              stroke={passed ? '#34d399' : '#f87171'}
              strokeWidth={10}
              fill="transparent"
              strokeDasharray={2 * Math.PI * 60}
              strokeDashoffset={animatedScore.interpolate({
                inputRange: [0, 100],
                outputRange: [2 * Math.PI * 60, 0],
              })}
              strokeLinecap="round"
              transform="rotate(-90 70 70)"
            />
          </Svg>
          <View style={styles.scoreTextOverlay}>
            <Text style={[styles.scoreText, { color: passed ? '#34d399' : '#f87171' }]}>
              {displayScore}%
            </Text>
            <Text style={styles.scoreSubtext}>
              {language === 'en' ? 'Average' : 'Promedio'}
            </Text>
          </View>
        </View>

        <View style={styles.scenariosList}>
          {scenarios.map((scenario, idx) => (
            <View key={idx} style={styles.scenarioRow}>
              <Text style={styles.scenarioTitle}>
                {scenario.title[language] || scenario.title.en}
              </Text>
              <Text style={[
                styles.scenarioScore, 
                scores[idx] === 100 ? {color: '#34d399'} : scores[idx] > 0 ? {color: '#fbbf24'} : {color: '#f87171'}
              ]}>
                {scores[idx]} pts
              </Text>
            </View>
          ))}
        </View>

        {passed ? (
          <View style={[styles.feedbackMsg, styles.feedbackMsgSuccess]}>
            <Text style={styles.feedbackMsgTitleSuccess}>
              {language === 'en' ? 'Excellent Work!' : '¡Excelente Trabajo!'}
            </Text>
            <Text style={styles.feedbackMsgTextSuccess}>
              {language === 'en' ? "You've successfully mastered these concepts." : 'Has dominado con éxito estos conceptos.'}
            </Text>
          </View>
        ) : (
          <View style={[styles.feedbackMsg, styles.feedbackMsgFail]}>
            <Text style={styles.feedbackMsgTitleFail}>
              {language === 'en' ? 'Needs Practice' : 'Necesita Práctica'}
            </Text>
            <Text style={styles.feedbackMsgTextFail}>
              {language === 'en' ? 'Review the material and try the quiz again to proceed.' : 'Revisa el material y vuelve a intentar la prueba para continuar.'}
            </Text>
          </View>
        )}

        <View style={styles.actionRow}>
          {passed ? (
            <TouchableOpacity 
              style={[styles.btn, styles.btnPrimary]} 
              onPress={() => onQuizComplete(averageScore)}
            >
              <Text style={styles.btnTextWhite}>
                {hasNext 
                  ? (language === 'en' ? 'Continue to Next Module →' : 'Continuar al Siguiente Módulo →')
                  : (language === 'en' ? 'Finish & View Final Stats →' : 'Finalizar y Ver Estadísticas →')
                }
              </Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity 
                style={[styles.btn, styles.btnPrimary, { flex: 1 }]} 
                onPress={() => {
                  setCurrentIndex(0);
                  setScores(shuffledScenarios.map(() => 100));
                  setIsFinished(false);
                  setShowNextButton(false);
                }}
              >
                <Text style={styles.btnTextWhite}>{language === 'en' ? 'Try Again' : 'Intentar de Nuevo'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnSecondary, { flex: 1 }]} onPress={onCancel}>
                <Text style={styles.btnTextWhite}>{language === 'en' ? 'Back to Lesson' : 'Volver a la Lección'}</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.quizContainer}>
      <View style={styles.quizHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.quizModeText}>
            {language === 'en' ? 'QUIZ MODE • QUESTION' : 'MODO DE PRUEBA • PREGUNTA'} {currentIndex + 1} {language === 'en' ? 'OF' : 'DE'} {shuffledScenarios.length}
          </Text>
          <Text style={styles.quizScenarioTitle}>
            {currentScenario.title[language] || currentScenario.title.en}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.scoreBlock}>
            <Text style={styles.scoreBlockLabel}>
              {language === 'en' ? 'Current Score' : 'Puntuación Actual'}
            </Text>
            <Text style={[
              styles.scoreBlockValue,
              scores[currentIndex] === 100 ? {color: '#34d399'} : scores[currentIndex] > 0 ? {color: '#fbbf24'} : {color: '#f87171'}
            ]}>
              {scores[currentIndex]} pts
            </Text>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={onCancel}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.simulatorArea}>
        {currentScenario.type === 'multiple-choice' ? (
          <MultipleChoiceSimulator
            key={currentScenario.id}
            scenario={currentScenario}
            onPass={handlePass}
            onFail={handleFail}
          />
        ) : (
          <ChartSimulator 
            key={currentScenario.id} 
            scenario={currentScenario} 
            onPass={handlePass} 
            onFail={handleFail} 
          />
        )}
      </View>

      <View style={styles.footer}>
        {showNextButton ? (
          <TouchableOpacity style={[styles.btn, styles.btnSuccess]} onPress={handleNext}>
            <Text style={styles.btnTextDark}>
              {currentIndex + 1 < shuffledScenarios.length 
                ? (language === 'en' ? 'Next Question →' : 'Siguiente Pregunta →')
                : (language === 'en' ? 'View Results →' : 'Ver Resultados →')
              }
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(currentIndex / shuffledScenarios.length) * 100}%` }]} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Active Quiz Styles
  quizContainer: {
    paddingBottom: 40,
  },
  quizHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 20,
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 16,
  },
  quizModeText: {
    color: '#818cf8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 8,
  },
  quizScenarioTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  scoreBlock: {
    alignItems: 'flex-end',
  },
  scoreBlockLabel: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  scoreBlockValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: '#94a3b8',
    fontSize: 16,
  },
  simulatorArea: {
    marginBottom: 24,
  },
  footer: {
    marginTop: 16,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#6366f1',
  },

  // Results Styles
  resultsContainer: {
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 24,
  },
  scoreCircleContainer: {
    width: 140,
    height: 140,
    marginBottom: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  scoreTextOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontSize: 36,
    fontWeight: '900',
  },
  scoreSubtext: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  },
  scenariosList: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  scenarioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  scenarioTitle: {
    color: '#cbd5e1',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    paddingRight: 12,
  },
  scenarioScore: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  feedbackMsg: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
  },
  feedbackMsgSuccess: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  feedbackMsgTitleSuccess: {
    color: '#34d399',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  feedbackMsgTextSuccess: {
    color: 'rgba(52, 211, 153, 0.8)',
    fontSize: 14,
  },
  feedbackMsgFail: {
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    borderColor: 'rgba(244, 63, 94, 0.2)',
  },
  feedbackMsgTitleFail: {
    color: '#fb7185',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  feedbackMsgTextFail: {
    color: 'rgba(251, 113, 133, 0.8)',
    fontSize: 14,
  },
  actionRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  btn: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#4f46e5',
    width: '100%',
  },
  btnSecondary: {
    backgroundColor: '#334155',
  },
  btnSuccess: {
    backgroundColor: '#10b981',
    width: '100%',
  },
  btnTextWhite: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  btnTextDark: {
    color: '#0f172a',
    fontWeight: '900',
    fontSize: 16,
  },
});
