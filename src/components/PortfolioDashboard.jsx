import { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  AreaChart, Area
} from "recharts";

// Helper: Format timestamp
const formatDate = (ts) => {
  const date = new Date(Number(ts));
  return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
};

const timeOptions = ["day", "week", "month", "allTime"];

const PortfolioDashboard = ({ portfolioData }) => {
  const [selectedTime, setSelectedTime] = useState("day");

  const selectedData = portfolioData?.find(([label]) => label === selectedTime);
  const { accountValueHistory = [], pnlHistory = [], vlm = "0" } = selectedData?.[1] || {};

  // Combine both datasets by timestamp
  const chartData = accountValueHistory.map(([timestamp, value], i) => ({
    time: formatDate(timestamp),
    accountValue: Number(value),
    pnl: Number(pnlHistory[i]?.[1] || 0),
  }));

  const currentPnl = Number(chartData[chartData.length - 1]?.pnl || 0);
  const startValue = Number(chartData[0]?.accountValue || 0);
  const endValue = Number(chartData[chartData.length - 1]?.accountValue || 0);
  const pnlPercentage = startValue !== 0 ? ((currentPnl / startValue) * 100).toFixed(2) : "0.00";

  return (
    <div className="w-full text-white space-y-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Portfolio Overview
          </h2>
          <p className="text-gray-400 mt-1">Track your Hyperliquid performance</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0 bg-gray-800 p-2 rounded-lg">
          {timeOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedTime(opt)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${selectedTime === opt
                ? "bg-gray-700 text-white shadow-md"
                : "text-gray-400 hover:text-white"
                }`}
            >
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4  p-6 shadow-lg">
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Volume</p>
          <p className="text-2xl font-bold">${Number(vlm).toLocaleString()}</p>
        </div>
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">PNL</p>
          <div className="flex items-end gap-2">
            <p className={`text-2xl font-bold ${currentPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${Math.abs(currentPnl).toFixed(2)}
            </p>
            <span className={`text-sm mb-1 ${currentPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {currentPnl >= 0 ? '↑' : '↓'} {pnlPercentage}%
            </span>
          </div>
        </div>
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Start Value</p>
          <p className="text-2xl font-bold">${startValue.toFixed(2)}</p>
        </div>
        <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">End Value</p>
          <p className="text-2xl font-bold">${endValue.toFixed(2)}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Account Value Chart */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-3 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Account Value</h3>
            <div className="text-right">
              <p className="text-sm text-gray-400">Current Value</p>
              <p className="text-xl font-bold text-teal-400">${endValue.toFixed(2)}</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorAccountValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  borderRadius: '0.5rem'
                }}
              />
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <Area
                type="monotone"
                dataKey="accountValue"
                stroke="#34d399"
                fillOpacity={1}
                fill="url(#colorAccountValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* PNL Chart */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-5 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Profit & Loss</h3>
            <div className="text-right">
              <p className="text-sm text-gray-400">Current PNL</p>
              <p className={`text-xl font-bold ${currentPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${currentPnl.toFixed(2)}
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPnl" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={currentPnl >= 0 ? "#4ade80" : "#f87171"} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={currentPnl >= 0 ? "#4ade80" : "#f87171"} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  borderColor: '#334155',
                  borderRadius: '0.5rem'
                }}
              />
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <Area
                type="monotone"
                dataKey="pnl"
                stroke={currentPnl >= 0 ? "#4ade80" : "#f87171"}
                fillOpacity={1}
                fill="url(#colorPnl)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PortfolioDashboard;