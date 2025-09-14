
import React, { useState, useCallback } from 'react';
// FIX: Add .ts/.tsx extensions to imports
import type { Language } from '../types.ts';
import { explainGrammar, generateGrammarExamples } from '../services/gemini.ts';
import ReactMarkdown from 'react-markdown';
import LoadingSpinner from './LoadingSpinner.tsx';
import Card from './Card.tsx';

const GrammarHelper: React.FC<{ language: Language }> = ({ language }) => {
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [examples, setExamples] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = useCallback(async () => {
    if (!topic) return;
    setIsLoading(true);
    setError(null);
    setExplanation('');
    setExamples([]);

    try {
      const [explanationResult, examplesResult] = await Promise.all([
        explainGrammar(topic, language),
        generateGrammarExamples(topic, language)
      ]);
      setExplanation(explanationResult);
      setExamples(examplesResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, language]);

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold text-white mb-4">Grammar Helper</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleExplain()}
            placeholder="Enter a grammar topic (e.g., 'past tense')"
            className="flex-grow p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none text-white placeholder:text-slate-400"
          />
          <button
            onClick={handleExplain}
            disabled={isLoading || !topic}
            className="px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 disabled:from-sky-500/50 disabled:to-cyan-400/50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Explaining...' : 'Explain'}
          </button>
        </div>
        {error && <div className="mt-4 text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <LoadingSpinner />
        </div>
      )}

      {explanation && (
        <Card>
          <article className="prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-white prose-strong:text-sky-400">
            <ReactMarkdown>{explanation}</ReactMarkdown>
          </article>
        </Card>
      )}

      {examples.length > 0 && (
        <Card>
          <h3 className="text-xl font-bold text-white mb-4">Examples</h3>
          <ul className="space-y-3 list-disc list-inside text-slate-300">
            {examples.map((example, index) => (
              <li key={index} className="italic">{example}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
};

export default GrammarHelper;