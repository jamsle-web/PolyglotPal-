
import { useState, useEffect, useCallback } from 'react';
// FIX: Add .ts extension to import
import type { VocabularyWord } from '../types.ts';

export const usePracticeDeck = (words: VocabularyWord[]) => {
  const [deck, setDeck] = useState<VocabularyWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState<number[]>([]);
  const [incorrectAnswers, setIncorrectAnswers] = useState<number[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);

  const shuffle = (array: VocabularyWord[]) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const startSession = useCallback(() => {
    if (words.length > 0) {
      setDeck(shuffle(words));
      setCurrentIndex(0);
      setIsFlipped(false);
      setCorrectAnswers([]);
      setIncorrectAnswers([]);
      setIsSessionActive(true);
    }
  }, [words]);

  useEffect(() => {
    // If words change, end the current session so the user can start a new one
    // with the new deck.
    if(isSessionActive) {
        setIsSessionActive(false);
    }
  // This should only run when the source `words` array changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words]);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const nextCard = (isCorrect: boolean) => {
    if (currentIndex >= deck.length) return;

    if (isCorrect) {
      setCorrectAnswers(prev => [...prev, currentIndex]);
    } else {
      setIncorrectAnswers(prev => [...prev, currentIndex]);
    }

    if (currentIndex < deck.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    } else {
      // End of deck
      setIsSessionActive(false);
    }
  };

  const currentCard = isSessionActive ? deck[currentIndex] : null;
  const progress = isSessionActive ? ((currentIndex + 1) / deck.length) * 100 : 0;
  
  return {
    startSession,
    flipCard,
    nextCard,
    currentCard,
    isFlipped,
    currentIndex,
    deckSize: deck.length,
    progress,
    correctCount: correctAnswers.length,
    incorrectCount: incorrectAnswers.length,
    isSessionActive,
  };
};
