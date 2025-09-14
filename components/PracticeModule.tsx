
import React, { useState, useEffect } from 'react';
// FIX: Add .ts/.tsx extensions to imports
import type { Language, VocabularyWord } from '../types.ts';
import { generateVocabulary } from '../services/gemini.ts';
import { usePracticeDeck } from '../hooks/usePracticeDeck.ts';
import LoadingSpinner from './LoadingSpinner.tsx';
import Card from './Card.tsx';
import { CheckIcon, XIcon, RefreshCwIcon } from './Icons.tsx';

const PracticeModule: React.FC<{ language: Language }> = ({ language }) => {
  const [topic, setTopic] = useState('common phrases');
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    startSession,
    flipCard,
    nextCard,
    currentCard,
    isFlipped,
    progress,
    correctCount,
    incorrectCount,
    isSessionActive,
    deckSize
  } = usePracticeDeck(words);

  useEffect(() => {
    const fetchDefaultWords = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await generateVocabulary('common phrases', language);
        setWords(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred fetching default words.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDefaultWords();
  }, [language]);

  const handleGenerateNewDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateVocabulary(topic, language);
      setWords(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const hasSessionEnded = !isSessionActive && (correctCount + incorrectCount === deckSize) && deckSize > 0;

  const renderSessionFinished = () => (
    <Card extraClasses="text-center">
      <h3 className="text-2xl font-bold mb-4 text-white">Session Complete!</h3>
      <div className="flex justify-center gap-8 my-4">
        <p className="text-lg">Correct: <span className="font-bold text-green-400 text-xl">{correctCount}</span></p>
        <p className="text-lg">Incorrect: <span className="font-bold text-red-400 text-xl">{incorrectCount}</span></p>
      </div>
      <button
        onClick={startSession}
        className="mt-4 px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 flex items-center gap-2 mx-auto"
      >
        <RefreshCwIcon className="w-5 h-5" />
        Practice Again
      </button>
    </Card>
  );

  const renderPracticeArea = () => {
    if (!currentCard) return null;

    return (
      <Card>
        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-2.5 mb-6">
            <div className="bg-gradient-to-r from-sky-500 to-cyan-400 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Card */}
        <div className="relative w-full max-w-lg mx-auto h-64 [perspective:1000px] cursor-pointer" onClick={flipCard}>
          <div
            className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
          >
            {/* Front */}
            <div className="absolute w-full h-full bg-slate-900/70 border border-slate-600 rounded-lg flex items-center justify-center p-4 [backface-visibility:hidden]">
              <p className="text-3xl font-bold text-center text-white">{currentCard.word}</p>
            </div>
            {/* Back */}
            <div className="absolute w-full h-full bg-slate-700/80 border border-slate-600 rounded-lg flex flex-col items-center justify-center p-4 [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <p className="text-3xl font-bold text-center text-sky-400">{currentCard.translation}</p>
              <p className="text-md italic text-slate-400 mt-2 text-center">"{currentCard.example}"</p>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex justify-center gap-8 mt-8">
            <button onClick={() => nextCard(false)} className="w-20 h-20 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shadow-lg hover:bg-red-500/40 transition-colors transform hover:scale-105">
                <XIcon className="w-10 h-10" />
            </button>
            <button onClick={() => nextCard(true)} className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shadow-lg hover:bg-green-500/40 transition-colors transform hover:scale-105">
                <CheckIcon className="w-10 h-10" />
            </button>
        </div>
      </Card>
    );
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <div className="flex justify-center py-10"><LoadingSpinner/></div>;
    }
    if (words.length > 0) {
      if (isSessionActive) {
        return renderPracticeArea();
      }
      if (hasSessionEnded) {
        return renderSessionFinished();
      }
      return (
        <Card extraClasses="text-center">
            <h3 className="text-xl font-bold text-white mb-4">Ready to Practice?</h3>
            <p className="text-slate-300 mb-6">Your deck on "{topic}" has {deckSize} words.</p>
            <button onClick={startSession} className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-400 text-white font-bold text-lg rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-500 transition-colors">
                Start Practice Session
            </button>
        </Card>
      )
    }
    return null;
  }

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold text-white mb-4">Practice Deck</h2>
        <form onSubmit={handleGenerateNewDeck} className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic for a new deck"
            className="flex-grow p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none text-white placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={isLoading || !topic}
            className="px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 disabled:from-sky-500/50 disabled:to-cyan-400/50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Generating...' : 'Create New Deck'}
          </button>
        </form>
        {error && <div className="mt-4 text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
      </Card>
      
      {renderContent()}
    </div>
  );
};

export default PracticeModule;