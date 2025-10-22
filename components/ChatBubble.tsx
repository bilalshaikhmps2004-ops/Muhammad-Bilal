
import React from 'react';
import type { Language } from '../types';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  text: string;
  language: Language;
  isLoading?: boolean;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ role, text, language, isLoading = false }) => {
  const isUser = role === 'user';
  const isUrdu = language === 'ur-PK';
  
  const bubbleClasses = isUser
    ? 'bg-cyan-600 rounded-br-none'
    : 'bg-gray-700 rounded-bl-none';
    
  const containerClasses = isUser ? 'justify-end' : 'justify-start';
  const langClass = isUrdu ? 'font-urdu text-lg' : '';

  return (
    <div className={`flex ${containerClasses}`}>
      <div className={`max-w-md lg:max-w-2xl px-5 py-3 rounded-2xl shadow-md ${bubbleClasses}`}>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
          </div>
        ) : (
          <p className={`whitespace-pre-wrap ${langClass}`} dir={isUrdu ? 'rtl' : 'ltr'}>
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
