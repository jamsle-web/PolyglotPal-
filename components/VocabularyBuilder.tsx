
import React, { useState, useCallback } from 'react';
// FIX: Add .ts/.tsx extensions to imports
import type { Language, VocabularyWord } from '../types.ts';
import { generateVocabulary } from '../services/gemini.ts';
import LoadingSpinner from './LoadingSpinner.tsx';
import Card from './Card.tsx';

const VocabularyBuilder: React.FC<{ language: Language }> = ({ language }) => {
  const [topic, setTopic] = useState('');
  const [vocabulary, setVocabulary] = useState<VocabularyWord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!topic) return;
    setIsLoading(true);
    setError(null);
    setVocabulary([]);
    try {
      const result = await generateVocabulary(topic, language);
      setVocabulary(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, language]);

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold text-white mb-4">Vocabulary Builder</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Enter a topic (e.g., 'food', 'travel')"
            className="flex-grow p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none text-white placeholder:text-slate-400"
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic}
            className="px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 disabled:from-sky-500/50 disabled:to-cyan-400/50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Generating...' : 'Generate'}
          </button>
        </div>
        {error && <div className="mt-4 text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
      </Card>
      
      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <LoadingSpinner />
        </div>
      )}

      {vocabulary.length > 0 && (
        <Card>
          <h3 className="text-xl font-bold text-white mb-4">
            Vocabulary for "{topic}"
          </h3>
          <ul className="space-y-4">
            {vocabulary.map((item, index) => (
              <li key={index} className="p-4 bg-slate-900/50 rounded-lg">
                <p className="font-bold text-lg text-sky-400">{item.word} - <span className="font-normal text-slate-300">{item.translation}</span></p>
                <p className="text-sm text-slate-400 mt-1 italic">"{item.example}"</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};

export default VocabularyBuilder;