import React, { useState, useEffect } from 'react';
import { Home, TrendingUp, MapPin, Square, Briefcase, Smile, Info, DollarSign, Activity, FileText } from 'lucide-react';
import { PredictionParams } from './types';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { cn } from './lib/utils';

const HISTORICAL_DATA = [
  { year: '2019', downtown: 36000000, suburb: 24800000, rural: 16000000 },
  { year: '2020', downtown: 37200000, suburb: 26400000, rural: 17200000 },
  { year: '2021', downtown: 40800000, suburb: 30400000, rural: 19200000 },
  { year: '2022', downtown: 44800000, suburb: 33600000, rural: 21600000 },
  { year: '2023', downtown: 43200000, suburb: 32800000, rural: 21200000 },
  { year: '2024', downtown: 46000000, suburb: 34800000, rural: 22400000 },
  { year: '2025', downtown: 48800000, suburb: 36800000, rural: 23600000 },
];

const FEATURE_IMPORTANCE = [
  { feature: 'Location', importance: 38 },
  { feature: 'Size (SqFt)', importance: 25 },
  { feature: 'Market Sentiment', importance: 15 },
  { feature: 'Employment Rate', importance: 12 },
  { feature: 'Rooms', importance: 10 },
];

export default function App() {
  const [params, setParams] = useState<PredictionParams>({
    location: 'suburb',
    sizeSqFt: 1500,
    rooms: 3,
    employmentRate: 95.5,
    sentiment: 'neutral',
  });

  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initial prediction
  useEffect(() => {
    handlePredict();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePredict = async () => {
    setIsPredicting(true);
    setError(null);
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`Prediction request failed: ${response.status}`);
      }

      const data = await response.json();
      setPredictedPrice(data.price);
    } catch (err) {
      console.error('Prediction error:', err);
      setError('Failed to get prediction. Is the backend server running?');
    } finally {
      setIsPredicting(false);
    }
  };

  const handleParamChange = (field: keyof PredictionParams, value: any) => {
    setParams(prev => ({ ...prev, [field]: value }));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#E2E8F0] font-sans flex flex-col">
      {/* Header */}
      <header className="bg-[#0F172A] border-b border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-blue-500" />
            <h1 className="text-xl font-semibold tracking-tight">House Price Predictor</h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1.5 bg-[#1E293B] px-3 py-1 rounded-full border border-[#334155] text-slate-300">
              <Activity className="w-4 h-4 text-emerald-400" /> Model Status: Active
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Input Form */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1E293B] rounded-xl border border-[#334155] overflow-hidden">
              <div className="p-5 border-b border-[#334155] bg-[#0F172A] flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                <h2 className="font-semibold text-slate-200">Model Inputs</h2>
              </div>

              <div className="p-6 space-y-5">
                {/* Location */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <MapPin className="w-4 h-4 text-slate-400" /> Location Sector
                  </label>
                  <select
                    value={params.location}
                    onChange={(e) => handleParamChange('location', e.target.value)}
                    className="w-full rounded-lg border-[#334155] border px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-[#0F172A] text-slate-200"
                  >
                    <option value="downtown">Downtown (Urban Core)</option>
                    <option value="suburb">Suburban Area</option>
                    <option value="rural">Rural / Outskirts</option>
                  </select>
                </div>

                {/* Size */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Square className="w-4 h-4 text-slate-400" /> Property Size (SqFt)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="500" max="5000" step="100"
                      value={params.sizeSqFt}
                      onChange={(e) => handleParamChange('sizeSqFt', parseInt(e.target.value))}
                      className="w-full accent-blue-500"
                    />
                    <span className="text-sm font-medium w-16 text-right text-slate-300">{params.sizeSqFt}</span>
                  </div>
                </div>

                {/* Rooms */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Home className="w-4 h-4 text-slate-400" /> Number of Rooms
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <button
                        key={num}
                        onClick={() => handleParamChange('rooms', num)}
                        className={cn(
                          "flex-1 py-1.5 text-sm font-medium rounded-md border transition-colors",
                          params.rooms === num
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-[#0F172A] text-slate-300 border-[#334155] hover:bg-[#1E293B]"
                        )}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Employment Rate */}
                <div className="space-y-2 pt-4 border-t border-[#334155]">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Briefcase className="w-4 h-4 text-slate-400" /> Regional Employment Rate (%)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="85" max="99" step="0.5"
                      value={params.employmentRate}
                      onChange={(e) => handleParamChange('employmentRate', parseFloat(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                    <span className="text-sm font-medium w-12 text-right text-slate-300">{params.employmentRate.toFixed(1)}%</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-snug">Higher employment rates generally drive up housing demand and prices.</p>
                </div>

                {/* Sentiment */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Smile className="w-4 h-4 text-slate-400" /> Macro Market Sentiment
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['negative', 'neutral', 'positive'] as const).map(sentiment => (
                      <button
                        key={sentiment}
                        onClick={() => handleParamChange('sentiment', sentiment)}
                        className={cn(
                          "py-2 text-xs font-medium rounded-md border transition-colors capitalize",
                          params.sentiment === sentiment
                            ? (sentiment === 'positive' ? "bg-emerald-900/30 text-emerald-400 border-emerald-500/30"
                              : sentiment === 'negative' ? "bg-rose-900/30 text-rose-400 border-rose-500/30"
                              : "bg-amber-900/30 text-amber-400 border-amber-500/30")
                            : "bg-[#0F172A] text-slate-300 border-[#334155] hover:bg-[#1E293B]"
                        )}
                      >
                        {sentiment}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handlePredict}
                  disabled={isPredicting}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-md transition-colors shadow-none disabled:opacity-70 flex items-center justify-center gap-2 mt-4"
                >
                  {isPredicting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <TrendingUp className="w-5 h-5" />
                  )}
                  {isPredicting ? 'Running Model...' : 'Predict House Price'}
                </button>

                {error && (
                  <p className="text-xs text-rose-400 mt-2 text-center">{error}</p>
                )}
              </div>
            </div>

            {/* Model Info Card */}
            <div className="bg-[#1E293B] rounded-xl border border-[#334155] text-slate-300 p-6 space-y-4">
              <div className="flex items-center gap-2 text-white">
                <Info className="w-5 h-5 text-blue-500" />
                <h3 className="font-semibold">About the Model</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                This project demonstrates a regression approach to real estate valuation. It uses a simulated ensemble model combining core property features (size, rooms, location) with macro-economic indicators (employment, sentiment) to predict market value.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#0F172A] p-2.5 rounded-lg border border-[#334155]">
                  <span className="block text-slate-500 mb-1">Architecture</span>
                  <span className="font-medium text-slate-200">XGBoost Regressor</span>
                </div>
                <div className="bg-[#0F172A] p-2.5 rounded-lg border border-[#334155]">
                  <span className="block text-slate-400 mb-1">R² Score</span>
                  <span className="font-medium text-slate-200">0.894 (Test Set)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Results & Charts */}
          <div className="lg:col-span-8 space-y-6">

            {/* Prediction Result */}
            <div className="bg-[#1E293B] rounded-xl border border-[#334155] p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

              <div className="space-y-1 relative z-10 text-center md:text-left">
                <h2 className="text-slate-400 font-medium tracking-wide text-sm uppercase">Predicted Market Value</h2>
                <div className="text-4xl md:text-5xl font-bold text-white tracking-tight flex items-center justify-center md:justify-start gap-1">
                  {predictedPrice !== null ? formatCurrency(predictedPrice) : '---'}
                </div>
                <p className="text-sm text-slate-500 mt-2 flex items-center justify-center md:justify-start gap-1.5">
                  <Info className="w-4 h-4" /> Based on current inputs & historical trends
                </p>
              </div>

              <div className="relative z-10 flex gap-3 text-sm">
                <div className="bg-blue-900/30 text-blue-300 px-4 py-3 rounded-xl border border-blue-500/30 flex flex-col items-center justify-center min-w-[100px]">
                  <span className="text-xs text-blue-400 font-medium mb-1">Price / SqFt</span>
                  <span className="font-semibold text-lg text-white">
                    {predictedPrice ? formatCurrency(predictedPrice / params.sizeSqFt) : '---'}
                  </span>
                </div>
                <div className="bg-emerald-900/30 text-emerald-300 px-4 py-3 rounded-xl border border-emerald-500/30 flex flex-col items-center justify-center min-w-[100px]">
                  <span className="text-xs text-emerald-400 font-medium mb-1">Est. Rent/Mo</span>
                  <span className="font-semibold text-lg text-white">
                    {predictedPrice ? formatCurrency(predictedPrice * 0.0045) : '---'}
                  </span>
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Historical Trend Chart */}
              <div className="bg-[#1E293B] p-6 rounded-xl border border-[#334155]">
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-100 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-400" /> Historical Price Trends
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Average prices by location over time</p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={HISTORICAL_DATA} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} dy={10} />
                      <YAxis
                        tickFormatter={(value) => `₹${value/100000}L`}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: '#94A3B8' }}
                        width={60}
                      />
                      <Tooltip
                        formatter={(value: number) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0F172A', color: '#E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)' }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px', color: '#94A3B8' }} />
                      <Line type="monotone" dataKey="downtown" name="Downtown" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="suburb" name="Suburb" stroke="#38bdf8" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="rural" name="Rural" stroke="#34d399" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Feature Importance Chart */}
              <div className="bg-[#1E293B] p-6 rounded-xl border border-[#334155]">
                <div className="mb-6">
                  <h3 className="font-semibold text-slate-100 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-400" /> Model Feature Importance
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Relative weight of inputs in XGBoost model</p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={FEATURE_IMPORTANCE} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="feature"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: '#94A3B8' }}
                        width={100}
                      />
                      <Tooltip
                        formatter={(value: number) => [`${value}%`, 'Importance']}
                        cursor={{ fill: '#0F172A' }}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0F172A', color: '#E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.3)' }}
                      />
                      <Bar dataKey="importance" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}