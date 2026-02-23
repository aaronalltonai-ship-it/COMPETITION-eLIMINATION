import React, { useState } from 'react';
import { AnalysisResult, adjustStrategy } from '../services/geminiService';
import { MapView } from './Map';
import { Target, TrendingUp, ShieldAlert, ExternalLink, MapPin, Loader2, Send, Hash, Key, Trophy } from 'lucide-react';

interface DashboardProps {
  data: AnalysisResult;
  businessName: string;
  onReset: () => void;
}

export function Dashboard({ data, businessName, onReset }: DashboardProps) {
  const [adjustment, setAdjustment] = useState('');
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [currentStrategy, setCurrentStrategy] = useState(data.overallStrategy);

  const handleAdjust = async () => {
    if (!adjustment.trim()) return;
    setIsAdjusting(true);
    try {
      const newStrategy = await adjustStrategy(currentStrategy, adjustment);
      setCurrentStrategy(newStrategy);
      setAdjustment('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsAdjusting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Market Analysis for {businessName}</h1>
          <p className="text-slate-500 mt-1">Found {data.competitors.length} local competitors</p>
        </div>
        <button 
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          New Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Map and Overall Strategy */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200">
            <MapView 
              userLocation={data.userLocation} 
              competitors={data.competitors} 
              businessName={businessName} 
            />
          </div>

          {/* User Ranking Analysis */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-100 rounded-lg">
                <Trophy className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Your Local Ranking</h2>
            </div>
            
            <div className="flex flex-wrap gap-3 mb-6">
              {data.userRanking?.estimatedRank && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 text-sm font-semibold border border-amber-200 shadow-sm">
                  <Hash className="w-4 h-4 text-amber-600" />
                  Estimated Rank #{data.userRanking.estimatedRank}
                </div>
              )}
              {data.userRanking?.topKeywords && data.userRanking.topKeywords.length > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-900 text-sm font-semibold border border-blue-200 shadow-sm">
                  <Key className="w-4 h-4 text-blue-600" />
                  {data.userRanking.topKeywords.join(', ')}
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Current Presence Analysis</h4>
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {data.userRanking?.rankingAnalysis || "No ranking analysis available."}
              </p>
            </div>
          </div>

          <div className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Target className="w-6 h-6 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Overall Market Strategy</h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap mb-6">
              {currentStrategy}
            </p>

            {/* Adjust Strategy Input */}
            <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Adjust this strategy (e.g. "Focus more on social media", "Make it cheaper")
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={adjustment}
                  onChange={(e) => setAdjustment(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAdjust()}
                  placeholder="How would you like to adjust the plan?"
                  className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-slate-50"
                  disabled={isAdjusting}
                />
                <button
                  onClick={handleAdjust}
                  disabled={isAdjusting || !adjustment.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAdjusting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Competitor List */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
            Top Competitors
          </h2>
          
          <div className="space-y-4">
            {data.competitors.map((competitor, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{competitor.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[200px]">{competitor.address}</span>
                    </div>
                  </div>
                  {competitor.website && competitor.website !== "Not provided" && (
                    <a 
                      href={competitor.website.startsWith('http') ? competitor.website : `https://${competitor.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      title="Visit Website"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Ranking Analysis</h4>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {competitor.estimatedRank && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-medium border border-amber-200">
                          <Hash className="w-3 h-3" />
                          Rank #{competitor.estimatedRank}
                        </div>
                      )}
                      {competitor.topKeywords && competitor.topKeywords.length > 0 && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium border border-blue-200">
                          <Key className="w-3 h-3" />
                          {competitor.topKeywords.slice(0, 3).join(', ')}
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100 whitespace-pre-wrap">
                      {competitor.rankingAnalysis}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      How to Beat Them
                    </h4>
                    <p className="text-sm text-indigo-900 bg-indigo-50/50 p-3 rounded-lg border border-indigo-50 whitespace-pre-wrap">
                      {competitor.beatStrategy}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
