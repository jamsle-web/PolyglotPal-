
import React, { useState, useCallback } from 'react';
// FIX: Add .ts/.tsx extensions to imports
import type { Language } from '../types.ts';
import { translateText } from '../services/gemini.ts';
import LoadingSpinner from './LoadingSpinner.tsx';
import Card from './Card.tsx';
import { RepeatIcon } from './Icons.tsx';

interface TranslatorProps {
  language: Language;
}

const Translator: React.FC<TranslatorProps> = ({ language }) => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState<Language>(language === 'French' ? 'English' : 'French');
  const [targetLang, setTargetLang] = useState<Language>(language);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleTranslate = useCallback(async () => {
    if (!inputText) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await translateText(inputText, sourceLang, targetLang);
      setTranslatedText(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [inputText, sourceLang, targetLang]);

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold text-white mb-4">Translator</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <p className="text-center font-semibold text-slate-300">{sourceLang}</p>
            <p className="text-center font-semibold text-slate-300 hidden md:block">{targetLang}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={6}
            placeholder={`Enter text in ${sourceLang}...`}
            className="w-full p-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none text-white placeholder:text-slate-400"
          />
          <button onClick={handleSwapLanguages} className="p-3 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors">
            <RepeatIcon className="w-6 h-6 text-slate-300" />
          </button>
          <p className="text-center font-semibold text-slate-300 md:hidden">{targetLang}</p>
          <div className="w-full p-3 bg-slate-900/50 border border-slate-600 rounded-lg min-h-[144px]">
            {isLoading ? <div className="flex justify-center items-center h-full"><LoadingSpinner /></div> : <p className="text-slate-200">{translatedText}</p>}
          </div>
        </div>
        <div className="mt-4">
          <button
            onClick={handleTranslate}
            disabled={isLoading || !inputText}
            className="w-full px-6 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 disabled:from-sky-500/50 disabled:to-cyan-400/50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? 'Translating...' : 'Translate'}
          </button>
        </div>
        {error && <div className="mt-4 text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}
      </Card>
    </div>
  );
};

export default Translator;