import React from 'react';
import { X, Check, Zap } from 'lucide-react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export function UpgradeModal({ isOpen, onClose, onUpgrade }: UpgradeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 bg-indigo-600 text-white relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-indigo-200 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Upgrade to PRO</h2>
          <p className="text-indigo-100">Unlock unlimited analysis and remove all ads.</p>
        </div>
        <div className="p-6">
          <ul className="space-y-4 mb-8">
            {[
              'Unlimited competitor analysis',
              'Ad-free experience',
              'Advanced AI strategy adjustments',
              'Priority support',
            ].map((perk, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700">
                <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-indigo-600" />
                </div>
                {perk}
              </li>
            ))}
          </ul>
          <button
            onClick={onUpgrade}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm"
          >
            Upgrade Now - $19/mo
          </button>
          <p className="text-center text-xs text-slate-400 mt-4">
            Cancel anytime. Secure payment via Stripe.
          </p>
        </div>
      </div>
    </div>
  );
}
