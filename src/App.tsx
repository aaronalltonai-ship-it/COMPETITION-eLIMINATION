import React, { useState } from 'react';
import { CompetitorForm } from './components/CompetitorForm';
import { Dashboard } from './components/Dashboard';
import { analyzeCompetition, AnalysisResult } from './services/geminiService';
import { Shield, AlertCircle } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [businessName, setBusinessName] = useState('');

  const handleAnalyze = async (formData: { businessName: string; website: string; industry: string; location: string }) => {
    setIsLoading(true);
    setError(null);
    setBusinessName(formData.businessName);
    
    try {
      const result = await analyzeCompetition(
        formData.businessName,
        formData.website,
        formData.industry,
        formData.location
      );
      setData(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">CompeteMap</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-rose-800 max-w-2xl mx-auto animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold">Analysis Failed</h3>
              <p className="text-sm mt-1 opacity-90">{error}</p>
            </div>
          </div>
        )}

        {!data ? (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <CompetitorForm onSubmit={handleAnalyze} isLoading={isLoading} />
          </div>
        ) : (
          <Dashboard 
            data={data} 
            businessName={businessName} 
            onReset={() => setData(null)} 
          />
        )}
      </main>
    </div>
  );
}
