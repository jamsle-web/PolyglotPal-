
import React, { useState, useEffect, useRef, useCallback } from 'react';
// FIX: Add .ts/.tsx extensions to imports
import type { Language, ChatMessage } from '../types.ts';
import { createTutorChat } from '../services/gemini.ts';
import type { Chat } from '@google/genai';
import { SendIcon } from './Icons.tsx';
import Card from './Card.tsx';
import LoadingSpinner from './LoadingSpinner.tsx';


const ChatMessageBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex ${isModel ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-md px-4 py-3 rounded-2xl ${isModel ? 'bg-slate-700/80 rounded-bl-none text-slate-200' : 'bg-gradient-to-br from-sky-500 to-cyan-500 text-white rounded-br-none'}`}>
                <p className="text-sm">{message.text}</p>
            </div>
        </div>
    );
};

const ChatTutor: React.FC<{ language: Language }> = ({ language }) => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsLoading(true);
        setHistory([]);
        const newChat = createTutorChat(language);
        setChat(newChat);
        
        // Initial greeting from AI
        const initialGreeting = language === 'French'
            ? 'Bonjour! Je suis ton tuteur IA. Comment ça va aujourd\'hui?'
            : 'Hello! I am your AI tutor. How are you today?';
        
        setHistory([{ role: 'model', text: initialGreeting }]);
        setIsLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [language]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleSend = useCallback(async () => {
        if (!input.trim() || !chat || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', text: input };
        setHistory(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await chat.sendMessage({ message: input });
            const modelMessage: ChatMessage = { role: 'model', text: response.text };
            setHistory(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
            const errorMessage: ChatMessage = { role: 'model', text: 'Sorry, I encountered an error. Please try again.' };
            setHistory(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [input, chat, isLoading]);

    return (
        <Card extraClasses="flex flex-col h-[calc(100vh-10rem)]">
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-slate-700/50 pb-4">
                Chat with your {language} Tutor
            </h2>
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {history.map((msg, index) => (
                    <ChatMessageBubble key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="max-w-md px-4 py-3 rounded-2xl bg-slate-700/80 rounded-bl-none">
                            <LoadingSpinner />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="mt-4 pt-4 border-t border-slate-700/50">
                <div className="flex items-center gap-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder={`Message in ${language}...`}
                        className="flex-grow p-3 bg-slate-700/50 border border-slate-600 rounded-full focus:ring-2 focus:ring-sky-500 focus:outline-none text-white placeholder:text-slate-400"
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-full shadow-lg hover:from-sky-600 hover:to-cyan-500 disabled:from-sky-500/50 disabled:to-cyan-400/50 disabled:cursor-not-allowed transition-all"
                    >
                        <SendIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </Card>
    );
};

export default ChatTutor;