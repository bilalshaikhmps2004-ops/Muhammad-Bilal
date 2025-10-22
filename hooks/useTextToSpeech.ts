
import { useCallback, useState, useEffect } from 'react';
import type { Language } from '../types';

export const useTextToSpeech = (language: Language) => {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(speechSynthesis.getVoices());
    };
    
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const speak = useCallback((text: string) => {
    if (!speechSynthesis) {
      console.error("Text-to-speech is not supported in your browser.");
      return;
    }

    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    
    // Find a suitable voice
    const targetVoice = voices.find(voice => voice.lang === language);
    if (targetVoice) {
      utterance.voice = targetVoice;
    } else {
      // Fallback for Urdu if a specific ur-PK voice is not found
      if (language === 'ur-PK') {
        const urduVoice = voices.find(voice => voice.lang.startsWith('ur'));
        if (urduVoice) utterance.voice = urduVoice;
      }
    }

    speechSynthesis.speak(utterance);
  }, [language, voices]);

  return speak;
};
