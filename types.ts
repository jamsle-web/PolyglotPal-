
import React from 'react';

export type Language = 'French' | 'English';

export interface LanguageOption {
  id: Language;
  name: string;
}

export type ModuleId = 'vocabulary' | 'grammar' | 'practice' | 'translator' | 'chat';

export interface Module {
  id: ModuleId;
  name: string;
  icon: React.FC<{ className?: string }>;
}

export interface VocabularyWord {
  word: string;
  translation: string;
  example: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  email: string;
}