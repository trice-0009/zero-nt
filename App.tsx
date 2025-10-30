import React, { useState, useEffect } from 'react';
import CalculatorForm from './components/CalculatorForm';
import ResultCard from './components/ResultCard';
import SplashScreen from './components/SplashScreen';
import HistoryCard from './components/HistoryCard';
import ThemeSwitcher from './components/ThemeSwitcher';
import { calculateWithdrawal } from './services/feeCalculator';
import type { CalculationInput, CalculationResult } from './types';
import { TARIFF_UPDATE_DATE } from './constants/tariffs';

function App() {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [history, setHistory] = useState<CalculationResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme from localStorage or system preference to avoid FOUC
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
      return localStorage.getItem('theme') as 'light' | 'dark';
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  // Effect to apply theme class and save preference
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Effect for splash screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); 
    return () => clearTimeout(timer);
  }, []);

  // Effect to load history from localStorage on startup
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('moncash-calculation-history');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage:", e);
    }
  }, []);


  const handleCalculate = (input: CalculationInput) => {
    try {
      setError(null);
      const calculationResult = calculateWithdrawal(input);
      const newResultWithId = { ...calculationResult, id: Date.now() };

      // Add to history and save to localStorage
      const updatedHistory = [newResultWithId, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('moncash-calculation-history', JSON.stringify(updatedHistory));

      setResult(newResultWithId);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Une erreur inattendue est survenue.');
      }
      setResult(null);
    }
  };

  const handleClear = () => {
    setResult(null);
    setError(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('moncash-calculation-history');
  };

  const formattedUpdateDate = new Date(TARIFF_UPDATE_DATE).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen font-sans text-slate-900 dark:text-slate-50 flex flex-col">
      {/* Main content area that grows to push the footer down */}
      <div className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md mx-auto">
          <header className="text-center mb-8 relative">
              <h1 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">Calculateur de Frais MonCash</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">Estimez les frais pour un retrait d'argent.</p>
              <div className="absolute top-0 right-0">
                <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} />
              </div>
          </header>
          
          <main className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-6 sm:p-8 transition-all duration-300">
            {!result ? (
              <CalculatorForm onCalculate={handleCalculate} error={error} />
            ) : (
              <ResultCard result={result} onClear={handleClear} />
            )}
          </main>

          <HistoryCard history={history} onClearHistory={handleClearHistory} />
        </div>
      </div>

      {/* Sticky footer */}
      <footer className="text-center p-4 text-sm text-slate-500 dark:text-slate-400">
        <p>Les calculs sont basés sur la grille tarifaire officielle de MonCash.</p>
        <p>Dernière mise à jour des tarifs: {formattedUpdateDate}</p>
        <p>Source: <a href="https://moncashdfs.com/cr/faq" target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline">moncashdfs.com</a></p>
      </footer>
    </div>
  );
}

export default App;