'use client';

import { useState } from 'react';
import { FaPlay, FaPause, FaVolumeUp } from 'react-icons/fa';

interface AudioPlayerProps {
  text: string;
  title: string;
}

export default function AudioPlayer({ text, title }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [language, setLanguage] = useState<'en-US' | 'ta-IN'>('en-US');

  const handlePlay = () => {
    if ('speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        utterance.rate = 0.9;
        utterance.onend = () => setIsPlaying(false);
        
        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-dark-bg rounded-card p-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button
          onClick={handlePlay}
          className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full"
        >
          {isPlaying ? <FaPause /> : <FaPlay className="ml-0.5" />}
        </button>
        <div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <FaVolumeUp className="mr-2" />
            Listen to Article
          </div>
        </div>
      </div>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as 'en-US' | 'ta-IN')}
        className="px-3 py-2 rounded-card border border-gray-300 dark:border-gray-600 bg-white dark:bg-dark-card text-sm"
      >
        <option value="en-US">English</option>
        <option value="ta-IN">Tamil</option>
      </select>
    </div>
  );
}
