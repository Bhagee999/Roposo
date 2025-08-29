import React, { useState, useEffect } from "react";

const Wallet = () => {
  const [balance, setBalance] = useState(0);
  const [rewards, setRewards] = useState(0);

  useEffect(() => {
    // Initial balance (random between 1000–50000)
    const randomAmount = Math.floor(Math.random() * (50000 - 1000 + 1)) + 1000;
    setBalance(randomAmount);

    // Initial reward points (random between 100–500)
    const randomPoints = Math.floor(Math.random() * (500 - 100 + 1)) + 100;
    setRewards(randomPoints);
  }, []);

  // Convert reward points to real money (1 point = ₹10)
  const handleConvertRewards = () => {
    if (rewards <= 0) {
      alert("⚠️ No reward points available to convert!");
      return;
    }
    const amount = rewards * 10;
    setBalance((prev) => prev + amount);
    alert(`🎉 Converted ${rewards} reward points into ₹${amount.toLocaleString()}!`);
    setRewards(0); // reset rewards after conversion
  };

  // Withdraw money
  const handleWithdraw = () => {
    if (balance <= 500) {
      alert("⚠️ Minimum balance required to withdraw is ₹500");
      return;
    }
    const amount = Math.floor(Math.random() * (balance / 2)) + 500;
    setBalance((prev) => prev - amount);
    alert(`💸 Withdrawn ₹${amount.toLocaleString()} successfully!`);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 text-center">
      {/* Wallet Balance */}
      <h1 className="text-2xl font-bold mb-4">💰 Wallet</h1>
      <div className="bg-gradient-to-r from-green-400 to-green-600 text-white rounded-xl shadow-lg py-6 mb-6">
        <p className="text-lg">Current Balance</p>
        <p className="text-3xl font-bold mt-2">₹ {balance.toLocaleString()}</p>
      </div>

      {/* Reward Points */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl shadow-lg py-4 mb-6">
        <p className="text-lg">Reward Points</p>
        <p className="text-2xl font-bold mt-1">{rewards} pts</p>
        <button
          onClick={handleConvertRewards}
          className="mt-3 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          🔄 Convert to Balance
        </button>
      </div>

      {/* Withdraw */}
      <div className="flex justify-center mb-6">
        <button
          onClick={handleWithdraw}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg shadow-md transition"
        >
          💸 Withdraw
        </button>
      </div>

      {/* Transaction History (Demo) */}
      <div className="text-left bg-gray-50 rounded-lg p-4 shadow">
        <h2 className="text-lg font-semibold mb-2">📜 Recent Transactions</h2>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>🎉 Converted 150 pts → ₹1,500</li>
          <li>💸 Withdrawn ₹800</li>
          <li>🎉 Converted 200 pts → ₹2,000</li>
          <li>💸 Withdrawn ₹1,200</li>
        </ul>
      </div>
    </div>
  );
};

export default Wallet;
