import React, { useState, useEffect } from 'react';
// FIX: Add .tsx extension to imports
import LoginPage from './components/LoginPage.tsx';
import Header from './components/Header.tsx';
import Sidebar from './components/Sidebar.tsx';
import VocabularyBuilder from './components/VocabularyBuilder.tsx';
import GrammarHelper from './components/GrammarHelper.tsx';
import Translator from './components/Translator.tsx';
import ChatTutor from './components/ChatTutor.tsx';
import PracticeModule from './components/PracticeModule.tsx';
// FIX: Add .ts extension to imports
import { LANGUAGES } from './constants.ts';
import type { Language, ModuleId, User } from './types.ts';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [currentLanguage, setCurrentLanguage] = useState<Language>('French');
  const [currentModule, setCurrentModule] = useState<ModuleId>('vocabulary');

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const handleLogin = (email: string) => {
    setUser({ email });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const renderModule = () => {
    switch (currentModule) {
      case 'vocabulary':
        return <VocabularyBuilder language={currentLanguage} />;
      case 'grammar':
        return <GrammarHelper language={currentLanguage} />;
      case 'translator':
        return <Translator language={currentLanguage} />;
      case 'chat':
        return <ChatTutor language={currentLanguage} />;
      case 'practice':
        return <PracticeModule language={currentLanguage} />;
      default:
        return <VocabularyBuilder language={currentLanguage} />;
    }
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col h-screen font-sans">
      <Header
        user={user}
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
        languages={LANGUAGES}
        onLogout={handleLogout}
      />
      <div className="flex flex-1 overflow-hidden">
        <div className="flex flex-col md:flex-row flex-1">
          <Sidebar currentModule={currentModule} setCurrentModule={setCurrentModule} />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto fade-in">
            {renderModule()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;