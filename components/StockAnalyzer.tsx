
import React, { useState } from 'react';
import { analyzeStock } from '../geminiService';
import { UserProfile } from '../types';

interface StockAnalyzerProps {
  profile: UserProfile;
}

const StockAnalyzer: React.FC<StockAnalyzerProps> = ({ profile }) => {
  const [ticker, setTicker] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker) return;
    setLoading(true);
    try {
      const result = await analyzeStock(ticker, profile);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold text-slate-800">Cek Kualitas Emiten</h3>
        <p className="text-slate-500 text-sm">
          Masukkan kode saham (misal: BBCA, ASII, TLKM) untuk analisis otomatis berdasarkan profilmu.
        </p>
      </div>

      <form onSubmit={handleAnalyze} className="flex gap-2">
        <input 
          type="text" 
          placeholder="Kode Saham..." 
          value={ticker}
          onChange={(e) => setTicker(e.target.value.toUpperCase())}
          className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none uppercase font-bold"
        />
        <button 
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-colors disabled:opacity-50"
        >
          {loading ? 'Menganalisis...' : 'Analisis'}
        </button>
      </form>

      {analysis && (
        <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200 prose prose-slate max-w-none">
          <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-2">
             <h4 className="text-lg font-bold m-0">Hasil Analisis: {ticker}</h4>
             <span className="text-xs text-slate-400">Powered by Gemini AI</span>
          </div>
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
            {analysis.text}
          </div>
          
          {analysis.sources.length > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-200">
              <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Referensi Data:</p>
              <div className="flex flex-wrap gap-2">
                {analysis.sources.map((src: any, i: number) => (
                  <a 
                    key={i} 
                    href={src.web?.uri} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs bg-white border border-slate-200 px-2 py-1 rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {src.web?.title || 'Sumber'}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!analysis && !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-300">
           <div className="text-6xl mb-4">🔍</div>
           <p className="font-medium text-lg italic text-slate-400">Siap menganalisis saham favoritmu...</p>
        </div>
      )}
    </div>
  );
};

export default StockAnalyzer;
