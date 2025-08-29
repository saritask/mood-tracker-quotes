"use client";
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function MoodTracker() {
  const [moods, setMoods] = useState<any[]>([]);

  // Load moods from localStorage
  useEffect(() => {
    const savedMoods = localStorage.getItem("moods");
    if (savedMoods) {
      setMoods(JSON.parse(savedMoods));
    }
  }, []);

  // Save mood selection
  const saveMood = (mood: string) => {
    const newMood = { date: new Date().toLocaleDateString(), mood };
    const updatedMoods = [...moods, newMood];
    setMoods(updatedMoods);
    localStorage.setItem("moods", JSON.stringify(updatedMoods));
  };

  // Prepare chart data (group moods by date)
  const groupedData: Record<string, { Happy: number; Neutral: number; Sad: number }> = {};

  moods.forEach((m) => {
    if (!groupedData[m.date]) {
      groupedData[m.date] = { Happy: 0, Neutral: 0, Sad: 0 };
    }
    groupedData[m.date][m.mood] += 1;
  });

  const chartData = Object.entries(groupedData).map(([date, counts]) => ({
    date,
    ...counts,
  }));

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-gradient-to-r from-pink-500 to-yellow-500 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">📊 Mood Tracker</h1>

      {/* Mood Buttons */}
      <div className="flex space-x-6 mb-8">
        <button
          onClick={() => saveMood("Happy")}
          className="bg-green-500 px-6 py-3 rounded-lg shadow hover:bg-green-600"
        >
          😀 Happy
        </button>
        <button
          onClick={() => saveMood("Neutral")}
          className="bg-gray-500 px-6 py-3 rounded-lg shadow hover:bg-gray-600"
        >
          😐 Neutral
        </button>
        <button
          onClick={() => saveMood("Sad")}
          className="bg-blue-500 px-6 py-3 rounded-lg shadow hover:bg-blue-600"
        >
          😢 Sad
        </button>
      </div>

      {/* Chart */}
      <div className="w-full max-w-3xl bg-white rounded-lg p-4 shadow text-black">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Happy" fill="#22c55e" />
            <Bar dataKey="Neutral" fill="#6b7280" />
            <Bar dataKey="Sad" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
