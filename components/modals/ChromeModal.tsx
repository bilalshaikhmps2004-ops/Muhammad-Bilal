
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChromeModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl h-4/5 flex flex-col animate-scale-up">
        <header className="flex items-center justify-between p-2 bg-gray-200 text-gray-800 rounded-t-lg border-b border-gray-300">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/></svg>
            <span className="font-sans text-sm font-medium">New Tab - Chrome</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-sm hover:bg-red-500 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </header>
        <div className="p-2 bg-gray-100 flex items-center gap-2">
            <div className="flex-1 bg-white rounded-full px-4 py-1.5 text-gray-600 text-sm border border-gray-300">
                https://www.google.com
            </div>
        </div>
        <div className="flex-1 bg-white flex flex-col items-center justify-center p-8">
            <h1 className="text-8xl font-bold text-gray-800">
                <span className="text-blue-500">G</span>
                <span className="text-red-500">o</span>
                <span className="text-yellow-500">o</span>
                <span className="text-blue-500">g</span>
                <span className="text-green-500">l</span>
                <span className="text-red-500">e</span>
            </h1>
            <div className="w-full max-w-lg mt-8 relative">
                <input type="text" className="w-full p-3 pl-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Search Google or type a URL"/>
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChromeModal;
