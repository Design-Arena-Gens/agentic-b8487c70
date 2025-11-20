'use client';

import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [showCharacter, setShowCharacter] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  const lyrics = [
    { text: "Johny, Johny", time: 0, speaker: "papa" },
    { text: "Yes, Papa?", time: 1.5, speaker: "johny" },
    { text: "Eating sugar?", time: 3, speaker: "papa" },
    { text: "No, Papa!", time: 4.5, speaker: "johny" },
    { text: "Telling lies?", time: 6, speaker: "papa" },
    { text: "No, Papa!", time: 7.5, speaker: "johny" },
    { text: "Open your mouth", time: 9, speaker: "papa" },
    { text: "Ha! Ha! Ha!", time: 10.5, speaker: "johny" },
  ];

  const startAnimation = () => {
    setIsPlaying(true);
    setCurrentLine(0);

    lyrics.forEach((lyric, index) => {
      setTimeout(() => {
        setCurrentLine(index);
        setShowCharacter(true);

        // Peekaboo effect
        if (index % 2 === 0) {
          setTimeout(() => setShowCharacter(false), 800);
        }
      }, lyric.time * 1000);
    });

    setTimeout(() => {
      setIsPlaying(false);
      setCurrentLine(0);
      setShowCharacter(true);
    }, 13000);
  };

  const getCurrentSpeaker = () => {
    return lyrics[currentLine]?.speaker || 'johny';
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-400 to-sky-200 flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-8 drop-shadow-lg">
          Johny Johny Yes Papa
        </h1>

        {/* Character Container */}
        <div className="relative w-96 h-96 mx-auto mb-8">
          {/* Peekaboo curtain effect */}
          <div
            className={`absolute inset-0 bg-gradient-to-b from-purple-600 to-purple-400 rounded-full transition-all duration-500 ${
              showCharacter ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
            }`}
            style={{ transformOrigin: 'center' }}
          />

          {/* Character */}
          <div
            className={`absolute inset-0 transition-all duration-500 ${
              showCharacter ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            }`}
            style={{ transformOrigin: 'center' }}
          >
            {/* Face */}
            <div className="relative w-full h-full">
              {/* Head */}
              <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-56 rounded-full ${
                getCurrentSpeaker() === 'papa' ? 'bg-amber-600' : 'bg-yellow-300'
              } border-8 border-amber-800 shadow-2xl transition-colors duration-300`}>

                {/* Eyes */}
                <div className="absolute top-16 left-8 w-12 h-12 bg-white rounded-full border-4 border-gray-800 animate-bounce">
                  <div className={`absolute top-2 ${isPlaying && currentLine % 2 === 0 ? 'left-2' : 'left-6'} w-6 h-6 bg-black rounded-full transition-all duration-300`}></div>
                </div>
                <div className="absolute top-16 right-8 w-12 h-12 bg-white rounded-full border-4 border-gray-800 animate-bounce" style={{ animationDelay: '0.1s' }}>
                  <div className={`absolute top-2 ${isPlaying && currentLine % 2 === 0 ? 'left-2' : 'left-6'} w-6 h-6 bg-black rounded-full transition-all duration-300`}></div>
                </div>

                {/* Nose */}
                <div className="absolute top-28 left-1/2 -translate-x-1/2 w-6 h-8 bg-orange-400 rounded-full border-2 border-amber-800"></div>

                {/* Mouth - animated when singing */}
                <div className={`absolute top-36 left-1/2 -translate-x-1/2 transition-all duration-200 ${
                  isPlaying ? 'w-16 h-16 bg-red-500 rounded-full' : 'w-12 h-6 bg-red-400 rounded-full'
                } border-4 border-amber-900`}>
                  {isPlaying && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-pink-300 rounded-full animate-pulse"></div>
                  )}
                </div>

                {/* Hair */}
                <div className="absolute -top-4 left-8 w-8 h-12 bg-amber-900 rounded-full transform -rotate-12"></div>
                <div className="absolute -top-4 left-16 w-8 h-12 bg-amber-900 rounded-full"></div>
                <div className="absolute -top-4 right-16 w-8 h-12 bg-amber-900 rounded-full"></div>
                <div className="absolute -top-4 right-8 w-8 h-12 bg-amber-900 rounded-full transform rotate-12"></div>

                {/* Sugar particles (when Johny speaking) */}
                {getCurrentSpeaker() === 'johny' && isPlaying && (
                  <>
                    <div className="absolute top-32 -right-4 w-3 h-3 bg-white rounded-full animate-ping"></div>
                    <div className="absolute top-36 -right-8 w-2 h-2 bg-white rounded-full animate-ping" style={{ animationDelay: '0.2s' }}></div>
                    <div className="absolute top-40 -right-6 w-3 h-3 bg-white rounded-full animate-ping" style={{ animationDelay: '0.4s' }}></div>
                  </>
                )}
              </div>

              {/* Body */}
              <div className={`absolute top-64 left-1/2 -translate-x-1/2 w-32 h-24 ${
                getCurrentSpeaker() === 'papa' ? 'bg-blue-600' : 'bg-green-400'
              } rounded-t-full border-4 border-gray-700 transition-colors duration-300`}></div>
            </div>
          </div>
        </div>

        {/* Lyrics Display */}
        <div className="bg-white/90 backdrop-blur rounded-2xl p-8 shadow-2xl min-h-32 mb-8">
          <p className={`text-3xl font-bold transition-all duration-300 ${
            getCurrentSpeaker() === 'papa' ? 'text-blue-600' : 'text-green-600'
          }`}>
            {isPlaying ? lyrics[currentLine]?.text : "Click play to start!"}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {isPlaying && `(${getCurrentSpeaker() === 'papa' ? 'Papa' : 'Johny'})`}
          </p>
        </div>

        {/* Play Button */}
        <button
          onClick={startAnimation}
          disabled={isPlaying}
          className={`px-12 py-4 text-2xl font-bold rounded-full shadow-lg transform transition-all duration-200 ${
            isPlaying
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-110 hover:shadow-2xl text-white'
          }`}
        >
          {isPlaying ? '🎵 Playing...' : '▶️ Play Song'}
        </button>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-16 h-16 bg-yellow-300 rounded-full animate-bounce opacity-50"></div>
      <div className="absolute top-20 right-20 w-20 h-20 bg-pink-300 rounded-full animate-bounce opacity-50" style={{ animationDelay: '0.3s' }}></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-purple-300 rounded-full animate-bounce opacity-50" style={{ animationDelay: '0.6s' }}></div>
      <div className="absolute bottom-32 right-32 w-14 h-14 bg-blue-300 rounded-full animate-bounce opacity-50" style={{ animationDelay: '0.9s' }}></div>
    </main>
  );
}
