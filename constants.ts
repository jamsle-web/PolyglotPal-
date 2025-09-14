
// FIX: Add .ts/.tsx extensions to imports
import type { LanguageOption, Module } from './types.ts';
import { BookOpenIcon, MessageSquareIcon, Globe2Icon, SparklesIcon, RefreshCwIcon } from './components/Icons.tsx';

export const LANGUAGES: LanguageOption[] = [
  { id: 'French', name: 'French' },
  { id: 'English', name: 'English' },
];

export const MODULES: Module[] = [
  { id: 'vocabulary', name: 'Vocabulary Builder', icon: BookOpenIcon },
  { id: 'grammar', name: 'Grammar Helper', icon: SparklesIcon },
  { id: 'practice', name: 'Practice', icon: RefreshCwIcon },
  { id: 'translator', name: 'Translator', icon: Globe2Icon },
  { id: 'chat', name: 'AI Tutor Chat', icon: MessageSquareIcon },
];
