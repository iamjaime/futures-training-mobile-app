import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLanguage } from '../../contexts/LanguageContext';

export default function MultipleChoiceSimulator({ scenario, onPass, onFail }) {
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const { language } = useLanguage();

  useEffect(() => {
    setSelectedOptionId(null);
    setIsCorrect(null);
  }, [scenario]);

  const shuffledOptions = useMemo(() => {
    const options = [...(scenario.options || [])];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  }, [scenario]);

  const handleSelect = (option) => {
    if (selectedOptionId !== null) return;
    
    setSelectedOptionId(option.id);
    const correct = !!option.isCorrect;
    setIsCorrect(correct);

    if (correct) {
      onPass();
    } else {
      onFail();
      setTimeout(() => {
        setSelectedOptionId(null);
        setIsCorrect(null);
      }, 1500);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.prompt}>
          {scenario.prompt?.[language] || scenario.prompt?.en || scenario.prompt}
        </Text>

        <View style={styles.optionsContainer}>
          {shuffledOptions.map((option) => {
            const isSelected = selectedOptionId === option.id;
            
            let btnStyle = [styles.optionBtn];
            let dotStyle = [styles.dot];
            let textStyle = [styles.optionText];

            if (isSelected && isCorrect) {
              btnStyle.push(styles.optionCorrect);
              dotStyle.push(styles.dotCorrect);
              textStyle.push(styles.textCorrect);
            } else if (isSelected && isCorrect === false) {
              btnStyle.push(styles.optionIncorrect);
              dotStyle.push(styles.dotIncorrect);
              textStyle.push(styles.textIncorrect);
            } else if (selectedOptionId !== null) {
              btnStyle.push(styles.optionDisabled);
              textStyle.push(styles.textDisabled);
            }

            return (
              <TouchableOpacity
                key={option.id}
                style={btnStyle}
                onPress={() => handleSelect(option)}
                disabled={selectedOptionId !== null}
                activeOpacity={0.7}
              >
                <View style={dotStyle}>
                  {isSelected && isCorrect && <Text style={styles.iconCorrect}>✓</Text>}
                  {isSelected && !isCorrect && <Text style={styles.iconIncorrect}>✕</Text>}
                </View>
                <Text style={textStyle}>
                  {option.text?.[language] || option.text?.en || option.text}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  card: {
    width: '100%',
    maxWidth: 600,
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    padding: 20,
  },
  prompt: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#475569',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    gap: 12,
  },
  optionCorrect: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#10b981',
  },
  optionIncorrect: {
    backgroundColor: 'rgba(244, 63, 94, 0.2)',
    borderColor: '#f43f5e',
  },
  optionDisabled: {
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    borderColor: 'rgba(71, 85, 105, 0.5)',
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#64748b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCorrect: {
    borderColor: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  dotIncorrect: {
    borderColor: '#f43f5e',
    backgroundColor: 'rgba(244, 63, 94, 0.2)',
  },
  iconCorrect: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: 'bold',
  },
  iconIncorrect: {
    color: '#f43f5e',
    fontSize: 12,
    fontWeight: 'bold',
  },
  optionText: {
    fontSize: 15,
    color: '#e2e8f0',
    flex: 1,
    fontWeight: '500',
  },
  textCorrect: {
    color: '#34d399',
  },
  textIncorrect: {
    color: '#fb7185',
  },
  textDisabled: {
    color: '#64748b',
  },
});
