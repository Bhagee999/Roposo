import React, { useState } from "react";

const Leaderboard = () => {
  const [activeBoard, setActiveBoard] = useState("viewers"); // viewers | creators
  const [activeTab, setActiveTab] = useState("weekly"); // weekly | monthly
 
  // Dummy Data
  const viewersWeekly = [
    { name: "kholai Reddy", points: 1200, avatar: "🔥" },
    { name: "Anjali Sharma", points: 1100, avatar: "💎" },
    { name: "Rohit Verma", points: 950, avatar: "⚡" },
    { name: "Sneha Reddy", points: 870, avatar: "🌟" },   
    { name: "Kiran Das", points: 800, avatar: "🚀" },
  ];
  const viewersMonthly = [
    { name: "Priya Mehta", points: 5400, avatar: "👑" },
    { name: "Arjun Nair", points: 5100, avatar: "🏅" }, 
    { name: "Suresh Iyer", points: 4800, avatar: "🌟" },
    { name: "Neha Gupta", points: 4500, avatar: "🔥" },
    { name: "Varun Singh", points: 4200, avatar: "⚡" },
  ];
  
  const creatorsWeekly = [  
    { name: "Vikram Rao", points: 1500, avatar: "🎥" },
    { name: "Meena Patel", points: 1350, avatar: "📸" },
    { name: "Aarav Singh", points: 1200, avatar: "🎬" },
    { name: "Ritika Sharma", points: 1100, avatar: "🎶" },
    { name: "Dev Anand", points: 1000, avatar: "🎤" },
  ];
  const creatorsMonthly = [
    { name: "Alok Jain", points: 6200, avatar: "🎥" },
    { name: "Shreya Kapoor", points: 5900, avatar: "📸" },
    { name: "Kabir Das", points: 5600, avatar: "🎬" },
    { name: "Tina Roy", points: 5300, avatar: "🎶" },
    { name: "Manish Yadav", points: 5000, avatar: "🎤" },
  ];

  // Select correct dataset
  const data =
    activeBoard === "viewers"
      ? activeTab === "weekly"
        ? viewersWeekly
        : viewersMonthly
      : activeTab === "weekly"
      ? creatorsWeekly
      : creatorsMonthly;

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-6">🏆 Leaderboards</h1>

      {/* Board Switch: Viewers | Creators */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setActiveBoard("viewers")}
          className={`px-4 py-2 rounded-l-lg font-semibold transition ${
            activeBoard === "viewers"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          👀 Viewers
        </button>
        <button
          onClick={() => setActiveBoard("creators")}
          className={`px-4 py-2 rounded-r-lg font-semibold transition ${
            activeBoard === "creators"
              ? "bg-orange-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          🎬 Creators
        </button>
      </div>

      {/* Tabs (Weekly / Monthly) */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setActiveTab("weekly")}
          className={`px-4 py-2 rounded-l-lg font-semibold transition ${
            activeTab === "weekly"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          📅 Weekly
        </button>
        <button
          onClick={() => setActiveTab("monthly")}
          className={`px-4 py-2 rounded-r-lg font-semibold transition ${
            activeTab === "monthly"
              ? "bg-purple-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          🗓️ Monthly
        </button>
      </div>

      {/* Leaderboard List */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2
          className={`text-lg font-semibold mb-4 ${
            activeTab === "weekly" ? "text-blue-600" : "text-purple-600"
          }`}
        >
          {activeBoard === "viewers"
            ? activeTab === "weekly"
              ? "👀 Weekly Top Viewers"
              : "👀 Monthly Top Viewers"
            : activeTab === "weekly"
            ? "🎬 Weekly Top Creators"
            : "🎬 Monthly Top Creators"}
        </h2>
        <ul className="space-y-3">
          {data.map((user, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-50 rounded-lg p-3 shadow-sm"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-white text-xl font-bold shadow">
                  {user.avatar}
                </div>
                <span className="font-medium">
                  #{index + 1} {user.name}
                </span>
              </div>
              <span className="text-sm font-bold text-green-600">
                {user.points} pts
              </span>
            </li> 
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard; 
