
import React from 'react';
// FIX: Add .ts extension to imports
import type { Module, ModuleId } from '../types.ts';
import { MODULES } from '../constants.ts';

interface SidebarProps {
  currentModule: ModuleId;
  setCurrentModule: (module: ModuleId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentModule, setCurrentModule }) => {
  return (
    <aside className="bg-gray-900/30 w-full md:w-64 p-4 md:p-6 border-b md:border-r border-slate-700/50">
      <nav>
        <ul className="flex flex-row md:flex-col gap-2">
          {MODULES.map(({ id, name, icon: Icon }) => (
            <li key={id} className="flex-1">
              <button
                onClick={() => setCurrentModule(id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-semibold transition-all duration-200 ease-in-out transform hover:-translate-y-0.5 ${
                  currentModule === id
                    ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden md:inline">{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;