import React from 'react';
import type { CalculationResult } from '../types';
import { formatCurrency } from '../utils/formatting';

interface HistoryCardProps {
  history: CalculationResult[];
  onClearHistory: () => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ history, onClearHistory }) => {
  if (history.length === 0) {
    return null; // Don't render anything if there is no history
  }

  return (
    <aside className="mt-8 bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-6 sm:p-8 transition-all duration-300">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Historique des calculs</h2>
        <button
          onClick={onClearHistory}
          className="text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline focus:outline-none"
          aria-label="Effacer l'historique des calculs"
        >
          Tout effacer
        </button>
      </div>
      <ul className="space-y-3 max-h-60 overflow-y-auto pr-2 -mr-2">
        {history.map((item) => (
          <li 
            key={item.id} 
            className="flex justify-between items-center p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
            aria-live="polite"
          >
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Montant à recevoir</p>
              <p className="font-bold text-slate-800 dark:text-slate-100">{formatCurrency(item.amountToWithdraw)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500 dark:text-slate-400">Total débité</p>
              <p className="font-semibold text-slate-600 dark:text-slate-300">{formatCurrency(item.amountOnAccount)}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default HistoryCard;
