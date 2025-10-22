
import React from 'react';
import type { Language } from '../types';

interface LanguageSwitcherProps {
  selectedLanguage: Language;
  onChange: (language: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ selectedLanguage, onChange }) => {
  return (
    <div className="flex items-center p-1 rounded-full bg-gray-700">
      <button
        onClick={() => onChange('en-US')}
        className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 ${selectedLanguage === 'en-US' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
      >
        English
      </button>
      <button
        onClick={() => onChange('ur-PK')}
        className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 font-urdu ${selectedLanguage === 'ur-PK' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
      >
        اردو
      </button>
    </div>
  );
};

export default LanguageSwitcher;
