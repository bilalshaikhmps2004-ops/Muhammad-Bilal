
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useTextToSpeech } from './hooks/useTextToSpeech';
import { processCommand } from './services/geminiService';
import type { Language, Message, CommandAction, AppName } from './types';
import ChatBubble from './components/ChatBubble';
import MicrophoneButton from './components/MicrophoneButton';
import LanguageSwitcher from './components/LanguageSwitcher';
import BiliIcon from './components/icons/BiliIcon';
import NotepadModal from './components/modals/NotepadModal';
import ChromeModal from './components/modals/ChromeModal';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en-US');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeModal, setActiveModal] = useState<AppName | null>(null);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const speak = useTextToSpeech(language);

  const handleCommand = useCallback((command: CommandAction) => {
    switch (command.action) {
      case 'OPEN_APP':
        if(command.payload.appName) {
          setActiveModal(command.payload.appName);
        }
        break;
      case 'GET_TIME':
        const now = new Date();
        const timeString = now.toLocaleTimeString(language.startsWith('ur') ? 'ur-PK' : 'en-US', { hour: '2-digit', minute:'2-digit' });
        const dateString = now.toLocaleDateString(language.startsWith('ur') ? 'ur-PK' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const timeResponse = language === 'ur-PK' 
          ? `جی، ابھی وقت ہے ${timeString} اور تاریخ ہے ${dateString}`
          : `Of course, the time is ${timeString} on ${dateString}`;
        
        setMessages(prev => [...prev, { role: 'assistant', text: timeResponse }]);
        speak(timeResponse);
        break;
      case 'SEARCH_WEB':
        if(command.payload.query) {
           window.open(`https://www.google.com/search?q=${encodeURIComponent(command.payload.query)}`, '_blank');
        }
        break;
      case 'GREETING':
      case 'UNRECOGNIZED':
        break; // The response text from Gemini is sufficient
    }
  }, [language, speak]);

  const onRecognize = useCallback(async (text: string) => {
    if (!text) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    setIsProcessing(true);

    try {
      const command = await processCommand(text, language);
      setMessages(prev => [...prev, { role: 'assistant', text: command.response }]);
      speak(command.response);
      handleCommand(command);
    } catch (error) {
      console.error('Error processing command:', error);
      const errorMsg = language === 'ur-PK' ? 'معافی، کچھ غلط ہو گیا ہے۔' : 'Sorry, something went wrong.';
      setMessages(prev => [...prev, { role: 'assistant', text: errorMsg }]);
      speak(errorMsg);
    } finally {
      setIsProcessing(false);
    }
  }, [language, speak, handleCommand]);

  const { isListening, startListening, stopListening, error } = useSpeechRecognition(language, onRecognize);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  useEffect(() => {
    const welcomeMessage = {
      role: 'assistant',
      text: language === 'en-US' 
        ? "Hello! I'm Bili. How can I help you today? Click the microphone to talk to me."
        : "خوش آمدید! میں بِلی ہوں۔ میں آپ کی کیا مدد کر سکتی ہوں؟ مجھ سے بات کرنے کے لیے مائیکروفون پر کلک کریں۔"
    } as Message;
    setMessages([welcomeMessage]);
    speak(welcomeMessage.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);


  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
       <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <BiliIcon className="w-8 h-8 text-cyan-400" />
          <h1 className="text-2xl font-bold text-gray-100">Bili <span className="text-cyan-400">Assistant</span></h1>
        </div>
        <LanguageSwitcher selectedLanguage={language} onChange={setLanguage} />
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatBubble key={index} role={msg.role} text={msg.text} language={language} />
        ))}
        {isProcessing && <ChatBubble role="assistant" text="..." language={language} isLoading={true} />}
        <div ref={endOfMessagesRef} />
      </main>

      {error && <div className="text-center text-red-400 text-sm mb-2">{error}</div>}

      <footer className="p-4 bg-gray-900">
        <div className="flex justify-center items-center">
          <MicrophoneButton isListening={isListening} onClick={isListening ? stopListening : startListening} />
        </div>
        <p className="text-center text-xs text-gray-500 mt-3">
          Bili Voice Assistant MVP. Web version for demonstration purposes.
        </p>
      </footer>
      
      <NotepadModal isOpen={activeModal === 'notepad'} onClose={() => setActiveModal(null)} />
      <ChromeModal isOpen={activeModal === 'chrome'} onClose={() => setActiveModal(null)} />
    </div>
  );
};

export default App;
