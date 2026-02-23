import React from 'react';

export function AdBanner() {
  return (
    <div className="w-full bg-slate-100 border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[120px] my-8 relative overflow-hidden group cursor-pointer hover:border-indigo-200 transition-colors">
      <div className="absolute top-2 right-3">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Advertisement</span>
      </div>
      <div className="text-center z-10">
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">Supercharge Your Local SEO</h3>
        <p className="text-slate-500 mt-1 text-sm">Get 50% off our premium local ranking toolkit today.</p>
      </div>
      {/* Decorative background elements */}
      <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-indigo-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}
