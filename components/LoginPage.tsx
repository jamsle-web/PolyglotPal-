import React, { useState } from 'react';
import { XIcon } from './Icons.tsx';

interface LoginPageProps {
  onLogin: (email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Added for a more complete form
  const [error, setError] = useState('');
  const [showVerification, setShowVerification] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    if (isSignUp) {
      // Simulate signup and verification message
      setShowVerification(true);
      // Automatically log in after a delay to simulate flow
      setTimeout(() => {
        onLogin(email);
      }, 3000);
    } else {
      // Direct login
      onLogin(email);
    }
  };

  const handleToggleForm = () => {
    setIsTransitioning(true);
    setTimeout(() => {
        setIsSignUp(prev => !prev);
        setEmail('');
        setPassword('');
        setError('');
        setIsTransitioning(false);
    }, 200);
  };

  const openModal = () => {
    setIsModalOpen(true);
    // Reset form state each time the modal opens
    setError('');
    setShowVerification(false);
    setIsSignUp(false);
    setEmail('');
    setPassword('');
  }

  const closeModal = () => {
    setIsModalOpen(false);
  }

  const renderModalContent = () => {
    if (showVerification) {
      return (
        <div className="text-center transition-opacity duration-300 ease-in-out">
            <h2 className="text-2xl font-bold text-white">Check your inbox!</h2>
            <p className="mt-4 text-slate-300">
                A verification email has been sent to <span className="font-bold text-sky-400">porcenatjamsle07@gmail.com</span>.
            </p>
            <p className="mt-4 text-slate-400 text-sm">Redirecting you to the app...</p>
        </div>
      );
    }

    return (
        <div className={`transition-opacity duration-200 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            <h2 className="text-3xl font-bold text-center text-white">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="mt-2 text-center text-slate-400">
              {isSignUp ? 'Start your language learning journey.' : 'Sign in to continue.'}
            </p>
            <form className="mt-8 space-y-6" onSubmit={handleFormSubmit} noValidate>
              <div className="rounded-md shadow-sm space-y-4">
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-3 border border-slate-600 bg-slate-700/50 placeholder-slate-400 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition-all duration-200"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="appearance-none rounded-md relative block w-full px-3 py-3 border border-slate-600 bg-slate-700/50 placeholder-slate-400 text-white focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition-all duration-200"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
              </div>
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <div>
                <button
                  type="submit"
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-sky-500 to-cyan-400 hover:from-sky-600 hover:to-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 transition-all transform hover:-translate-y-0.5"
                >
                  {isSignUp ? 'Sign Up' : 'Sign In'}
                </button>
              </div>
            </form>
             <p className="mt-6 text-center text-sm text-slate-400">
                {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                <button onClick={handleToggleForm} className="font-medium text-sky-400 hover:text-sky-300 transition-colors duration-200">
                    {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
            </p>
        </div>
    );
  };

  return (
    <div className="min-h-screen text-white overflow-hidden">
      <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-center z-10">
        <h1 className="text-2xl font-bold">
          Polyglot<span className="text-sky-400">Pal</span>
        </h1>
        <button
          onClick={openModal}
          className="font-semibold px-4 py-2 rounded-md hover:bg-slate-700/50 transition-colors"
        >
          Login
        </button>
      </header>

      <main className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white opacity-0 [animation:slideInDown_1s_ease-out_forwards]"
          style={{ textShadow: '0 0 15px rgba(var(--primary-glow), 0.5)' }}
        >
          Unlock Your Language Potential
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-300 opacity-0 [animation:slideInUp_1s_ease-out_0.5s_forwards]">
          Master French and English with a revolutionary, AI-powered learning companion. Your journey to fluency starts here.
        </p>
        <button
          onClick={openModal}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold text-lg rounded-lg shadow-lg hover:from-sky-600 hover:to-cyan-500 transition-all transform hover:scale-105 opacity-0 [animation:slideInUp_1s_ease-out_1s_forwards]"
        >
          Get Started
        </button>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 fade-in">
          <div className="relative w-full max-w-md p-8 bg-slate-800/60 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/50">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-slate-400 hover:text-white transition-colors"
              aria-label="Close"
            >
              <XIcon className="w-6 h-6" />
            </button>
            {renderModalContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;