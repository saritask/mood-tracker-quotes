"use client";
import { useState } from "react";

export default function Home() {
  // Mood options
  const moods: Record<string, string> = {
    Happy: "😊",
    Sad: "😢",
    Stressed: "😖",
    Motivated: "💪",
    Tired: "😴",
  };

  // State for mood, quotes, and AI
  const [mood, setMood] = useState("Happy");
  const [quote, setQuote] = useState("Choose a mood and click Get Quote!");
  const [aiQuote, setAiQuote] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  // Predefined quotes by mood
  const quotesByMood: Record<string, string[]> = {
    Happy: [
      "Happiness is the best makeup.",
      "Smile big, laugh often, and spread positivity.",
      "The more you praise and celebrate your life, the more there is in life to celebrate."
    ],
    Sad: [
      "Every storm runs out of rain.",
      "This too shall pass.",
      "Tears are words that need to be written."
    ],
    Stressed: [
      "Relax. Nothing is under control.",
      "Breathe. You’re stronger than you think.",
      "Don’t stress the could haves. If it should have, it would have."
    ],
    Motivated: [
      "Push yourself, because no one else is going to do it for you.",
      "Great things never come from comfort zones.",
      "Dream big, work hard, stay focused."
    ],
    Tired: [
      "Rest if you must, but don’t you quit.",
      "Even the stars need darkness to shine.",
      "Take a break. Recharge. Come back stronger."
    ],
  };

  // Function: Get random quote
  const getQuote = () => {
    const moodQuotes = quotesByMood[mood];
    const randomIndex = Math.floor(Math.random() * moodQuotes.length);
    setQuote(moodQuotes[randomIndex]);
  };

  // Function: Speak the quote
  const speakQuote = () => {
    const speech = new SpeechSynthesisUtterance(quote);
    window.speechSynthesis.speak(speech);
  };

  // Function: Fetch AI-powered quote based on mood
  const fetchAIQuote = async (topic: string) => {
    setLoadingAI(true);
    const res = await fetch("/api/aiquote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });
    const data = await res.json();
    setAiQuote(data.quote);
    setLoadingAI(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-10 bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
      <h1 className="text-4xl font-bold mb-6">🌟 Mood-Based Quote Generator 🌟</h1>

      {/* Mood Buttons */}
      <div className="flex space-x-4 mb-6">
        {Object.entries(moods).map(([moodName, emoji]) => (
          <button
            key={moodName}
            onClick={() => setMood(moodName)}
            className={`px-4 py-2 rounded-2xl shadow-lg text-2xl ${
              mood === moodName
                ? "bg-yellow-400 text-black"
                : "bg-white text-indigo-600 hover:bg-gray-200"
            }`}
          >
            {emoji} {moodName}
          </button>
        ))}
      </div>

      {/* Display Quote */}
      <p className="text-xl italic mb-6 text-center max-w-2xl">“{quote}”</p>

      {/* Action Buttons */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={getQuote}
          className="bg-white text-indigo-600 px-6 py-3 rounded-2xl shadow-lg hover:bg-gray-200"
        >
          Get Quote
        </button>

        <button
          onClick={speakQuote}
          className="bg-green-500 text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-green-600"
        >
          🔊 Speak Quote
        </button>
      </div>

      {/* AI Quote Section */}
      <div className="flex flex-col items-center mt-6">
        <button
          onClick={() => fetchAIQuote(mood)}
          className="bg-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-purple-700"
        >
          ⚡ Generate AI Quote
        </button>

        {loadingAI && <p className="mt-4">Generating...</p>}
        {aiQuote && (
          <p className="mt-4 text-lg font-semibold italic">“{aiQuote}”</p>
        )}
      </div>
    </div>
  );
}
