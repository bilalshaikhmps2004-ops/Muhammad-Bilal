
import React from 'react';
import MicrophoneIcon from './icons/MicrophoneIcon';

interface MicrophoneButtonProps {
  isListening: boolean;
  onClick: () => void;
}

const MicrophoneButton: React.FC<MicrophoneButtonProps> = ({ isListening, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`relative flex items-center justify-center w-20 h-20 rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500/50
        ${isListening ? 'bg-red-600 shadow-lg' : 'bg-cyan-600 shadow-md'}`}
      aria-label={isListening ? 'Stop listening' : 'Start listening'}
    >
      <span className={`absolute inline-flex h-full w-full rounded-full opacity-75
        ${isListening ? 'animate-ping bg-red-400' : ''}`}>
      </span>
      <MicrophoneIcon className="w-8 h-8 text-white relative" />
    </button>
  );
};

export default MicrophoneButton;
