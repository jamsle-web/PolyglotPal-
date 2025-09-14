import React, { useState, useRef, useEffect } from 'react';
// FIX: Add .ts extension to import
import type { Language, LanguageOption, User } from '../types.ts';
// FIX: Add .tsx extension to import
import { GlobeIcon, LogOutIcon, UserIcon } from './Icons.tsx';

interface HeaderProps {
  user: User;
  currentLanguage: Language;
  setCurrentLanguage: (lang: Language) => void;
  languages: LanguageOption[];
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, currentLanguage, setCurrentLanguage, languages, onLogout }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex-shrink-0 bg-gray-900/50 backdrop-blur-sm shadow-lg p-4 border-b border-slate-700/50 flex justify-between items-center z-10">
      <h1 className="text-xl md:text-2xl font-bold text-white">
        Polyglot<span className="text-sky-400">Pal</span>
      </h1>
      <div className="flex items-center gap-4 md:gap-6">
        <div className="relative">
          <div className="flex items-center space-x-2 text-slate-300">
              <GlobeIcon className="w-5 h-5" />
              <select
                value={currentLanguage}
                onChange={(e) => setCurrentLanguage(e.target.value as Language)}
                className="bg-transparent font-semibold focus:outline-none appearance-none cursor-pointer"
              >
              {languages.map((lang) => (
                  <option key={lang.id} value={lang.id} className="bg-slate-800 text-white">
                  {lang.name}
                  </option>
              ))}
              </select>
          </div>
        </div>
        
        <div className="relative" ref={profileRef}>
          <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center ring-2 ring-offset-2 ring-offset-gray-900 ring-sky-500">
            <UserIcon className="w-6 h-6 text-white"/>
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 origin-top-right bg-slate-800/80 backdrop-blur-lg rounded-md shadow-2xl ring-1 ring-white/10 focus:outline-none fade-in">
              <div className="py-1">
                <div className="px-4 py-2 border-b border-slate-700">
                    <p className="text-sm text-slate-400">Signed in as</p>
                    <p className="text-sm font-medium text-white truncate">{user.email}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-sky-500 hover:text-white transition-colors"
                >
                  <LogOutIcon className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;