"use client";

import React, { useState, useEffect } from 'react';
import { Timer, Languages, Zap, Turtle, Mic, Copy, Coffee, Mail } from 'lucide-react';

// Configuration des vitesses de parole (WPM) par langue
const LANGUAGE_CONFIG = {
  en: { name: 'English', multiplier: 1.0, defaultWpm: 150 },
  fr: { name: 'Français', multiplier: 0.85, defaultWpm: 130 },
  es: { name: 'Español', multiplier: 0.9, defaultWpm: 140 },
};

const SPEED_PRESETS = {
  slow: { label: 'Slow', wpmOffset: -30, icon: <Turtle size={18} /> },
  normal: { label: 'Conversational', wpmOffset: 0, icon: <Mic size={18} /> },
  fast: { label: 'Hype', wpmOffset: 40, icon: <Zap size={18} /> },
};

export default function ScriptTimer() {
  const [text, setText] = useState('');
  const [lang, setLang] = useState('en');
  const [speed, setSpeed] = useState('normal');
  const [time, setTime] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
    setWordCount(words);

    const baseWpm = LANGUAGE_CONFIG[lang as keyof typeof LANGUAGE_CONFIG].defaultWpm;
    const offset = SPEED_PRESETS[speed as keyof typeof SPEED_PRESETS].wpmOffset;
    const finalWpm = baseWpm + offset;

    const totalSeconds = (words / finalWpm) * 60;
    setTime(totalSeconds);
  }, [text, lang, speed]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return `${mins > 0 ? `${mins}m ` : ''}${secs}s`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert("Script copied!");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
      </div>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-indigo-400 mb-4">
            <Timer size={32} className="animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
            The Script <span className="text-indigo-400">Timer</span>
          </h1>
          <p className="text-slate-400 text-lg">Calibrate your speech for TikTok, YouTube & Podcasts.</p>
        </header>

        <div className="grid gap-8">
          {/* Controls Panel */}
          <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-2xl flex flex-wrap items-center justify-between gap-6">
            
            {/* Language Picker */}
            <div className="flex items-center gap-3">
              <Languages className="text-slate-400" size={20} />
              <div className="flex gap-2">
                {Object.entries(LANGUAGE_CONFIG).map(([key, value]) => (
                  <button 
                    key={key}
                    onClick={() => setLang(key)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${lang === key ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
                  >
                    {value.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Speed Presets */}
            <div className="flex items-center gap-3">
              <div className="flex gap-2 p-1 bg-slate-900/50 rounded-full border border-slate-700">
                {Object.entries(SPEED_PRESETS).map(([key, value]) => (
                  <button 
                    key={key}
                    onClick={() => setSpeed(key)}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${speed === key ? 'bg-slate-200 text-slate-900' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    {value.icon} {value.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Editor Area */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#1e293b] border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
              
              {/* Live Metrics Bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-900/80 border-b border-slate-700">
                <div className="flex gap-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Words</span>
                    <span className="text-xl font-mono font-semibold text-white">{wordCount}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Estimated Time</span>
                    <span className={`text-xl font-mono font-semibold transition-colors ${time > 60 ? 'text-red-400' : 'text-indigo-400'}`}>
                      {formatTime(time)}
                    </span>
                  </div>
                </div>
                <button onClick={copyToClipboard} className="p-2 hover:bg-slate-700 rounded-xl transition-colors text-slate-400 hover:text-white">
                  <Copy size={20} />
                </button>
              </div>

              {/* Textarea */}
              <textarea 
                className="w-full h-[400px] p-6 bg-transparent text-slate-300 text-lg leading-relaxed outline-none resize-none placeholder:text-slate-600"
                placeholder="Start typing your script here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              {/* Warning Overlay */}
              {time > 60 && (
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-red-500/10 border border-red-500/20 backdrop-blur-md rounded-2xl text-red-400 text-sm animate-in fade-in slide-in-from-bottom-2">
                  ⚠️ <strong className="font-bold">Too long for a Reel/Short!</strong> Try to remove about {Math.round((time - 60) * 2.5)} words to stay under 60s.
                </div>
              )}
            </div>
          </div>

          {/* Footer / CTA */}
          <footer className="flex flex-wrap justify-center gap-4 pt-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-2xl transition-all text-slate-300 font-medium">
              <Mail size={18} /> Save to Email
            </button>
            <a 
              href="https://www.buymeacoffee.com" 
              target="_blank" 
              className="flex items-center gap-2 px-6 py-3 bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/20 rounded-2xl transition-all text-yellow-500 font-medium"
            >
              <Coffee size={18} /> Buy me a coffee
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}
