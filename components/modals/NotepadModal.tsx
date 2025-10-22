
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotepadModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl h-3/4 flex flex-col animate-scale-up">
        <header className="flex items-center justify-between p-2 bg-gray-200 text-gray-800 rounded-t-lg border-b border-gray-300">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 22h16a2 2 0 002-2V4a2 2 0 00-2-2H4a2 2 0 00-2 2v16a2 2 0 002 2zM9 4v16M4 9h5M4 15h5" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="font-sans text-sm font-medium">Untitled - Notepad</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-sm hover:bg-red-500 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </header>
        <textarea
          className="flex-1 w-full p-3 bg-white text-black font-mono text-sm resize-none focus:outline-none"
          placeholder="Start typing..."
        />
      </div>
    </div>
  );
};

export default NotepadModal;
