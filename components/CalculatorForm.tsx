import React, { useState } from 'react';
import type { CalculationInput } from '../types';

interface CalculatorFormProps {
  onCalculate: (input: CalculationInput) => void;
  error: string | null;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ onCalculate, error }) => {
  const [amount, setAmount] = useState('');
  const [withdrawAll, setWithdrawAll] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    
    onCalculate({
      amount: isNaN(parsedAmount) ? 0 : parsedAmount,
      agentFee: 0, // This field is not used in the current calculation logic
      withdrawAll: withdrawAll,
    });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and a single decimal point for flexible input
    if (/^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const labelText = withdrawAll 
    ? "Montant total sur le compte" 
    : "Montant à retirer";
  
  const placeholderText = withdrawAll
    ? "Ex: 5000"
    : "Ex: 4500";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-4 rounded-md" role="alert">
          <p className="font-bold">Erreur</p>
          <p>{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          {labelText}
        </label>
        <div className="relative">
          <input
            type="text"
            id="amount"
            name="amount"
            value={amount}
            onChange={handleAmountChange}
            inputMode="decimal"
            placeholder={placeholderText}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-sky-500 focus:border-sky-500 text-slate-900 dark:text-slate-50"
            required
            autoFocus
          />
          <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-slate-500">
            GDS
          </span>
        </div>
      </div>
      
      <div className="flex items-center">
        <input
          id="withdrawAll"
          name="withdrawAll"
          type="checkbox"
          checked={withdrawAll}
          onChange={(e) => setWithdrawAll(e.target.checked)}
          className="h-4 w-4 text-sky-600 focus:ring-sky-500 border-slate-300 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-700"
        />
        <label htmlFor="withdrawAll" className="ml-3 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Retirer la totalité du montant disponible ?
        </label>
      </div>

      <div>
        <button
          type="submit"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-sky-300 dark:focus:ring-sky-800 transition-colors"
        >
          Calculer les frais
        </button>
      </div>
    </form>
  );
};

export default CalculatorForm;
