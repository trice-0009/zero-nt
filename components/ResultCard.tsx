import React from 'react';
import type { CalculationResult } from '../types';
import { formatCurrency } from '../utils/formatting';

interface ResultCardProps {
  result: CalculationResult;
  onClear: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onClear }) => {
  return (
    <div className="bg-white dark:bg-slate-800 shadow-lg rounded-xl p-6 border border-slate-200 dark:border-slate-700">
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">Résumé de la transaction</h2>
      
      {result.isAmountTooHigh && (
        <div className="mb-4 bg-yellow-100 dark:bg-yellow-900/50 border-l-4 border-yellow-500 text-yellow-700 dark:text-yellow-300 p-4 rounded-md" role="alert">
          <p className="font-bold">Attention</p>
          <p>Le montant à retirer dépasse la limite de retrait maximale autorisée par MonCash.</p>
        </div>
      )}

      <div className="space-y-4 text-slate-600 dark:text-slate-300">
        <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
          <span className="font-medium">Montant à recevoir :</span>
          <span className="font-bold text-lg text-sky-600 dark:text-sky-400">{formatCurrency(result.amountToWithdraw)}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700">
          <span className="font-medium">Frais de retrait (MonCash) :</span>
          <span className="font-semibold">{formatCurrency(result.moncashFee)}</span>
        </div>
        
        {result.feeTier && (
           <div className="flex justify-between items-center py-3 border-b border-slate-200 dark:border-slate-700 text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">Tranche de frais appliquée :</span>
            <span className="font-semibold text-slate-500 dark:text-slate-400">
              {formatCurrency(result.feeTier.min)} - {formatCurrency(result.feeTier.max)}
            </span>
          </div>
        )}

        <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg mt-2">
          <span className="font-bold text-slate-800 dark:text-slate-100">Total débité du compte :</span>
          <span className="font-extrabold text-xl text-slate-900 dark:text-white">{formatCurrency(result.amountOnAccount)}</span>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onClear}
          className="w-full sm:w-auto bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold py-3 px-6 rounded-lg focus:outline-none focus:ring-4 focus:ring-slate-300 dark:focus:ring-slate-600 transition-colors"
        >
          Faire un autre calcul
        </button>
      </div>
    </div>
  );
};

export default ResultCard;