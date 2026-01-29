
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { getTopRecommendations } from '../geminiService';

interface PortfolioPlannerProps {
  profile: UserProfile;
}

const PortfolioPlanner: React.FC<PortfolioPlannerProps> = ({ profile }) => {
  const [capital, setCapital] = useState<number>(10000000);
  const [riskTolerance, setRiskTolerance] = useState<number>(10);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await getTopRecommendations(capital, profile, riskTolerance);
      setRecommendations(data);
    } catch (error) {
      console.error("Error generating recommendations:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold text-slate-800">Rekomendasi Saham Otomatis</h3>
        <p className="text-slate-500 text-sm">
          Beri tahu kami modalmu, dan AI akan meracik rekomendasi saham terbaik dengan manajemen risiko ketat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-200">
        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Total Modal Investasi (Rp)</span>
            <input 
              type="number" 
              value={capital}
              onChange={(e) => setCapital(Number(e.target.value))}
              className="mt-1 block w-full px-4 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-bold"
            />
          </label>
          <div className="flex justify-between text-xs text-slate-400 font-bold uppercase">
             <span>Minimal Rp 1jt</span>
             <span>Disarankan modal dingin</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Toleransi Risiko Maksimal (%)</span>
            <div className="flex items-center gap-4 mt-1">
              <input 
                type="range" min="2" max="25" step="1"
                value={riskTolerance}
                onChange={(e) => setRiskTolerance(Number(e.target.value))}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
              />
              <span className="font-bold text-red-600 w-12 text-right">{riskTolerance}%</span>
            </div>
          </label>
          <p className="text-xs text-slate-500">Batas Stop Loss rata-rata yang akan diterapkan pada setiap rekomendasi.</p>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="md:col-span-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Menghitung Strategi...
            </>
          ) : 'Dapatkan Rekomendasi Sekarang 🚀'}
        </button>
      </div>

      {recommendations.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-5 bg-slate-900 text-white flex justify-between items-center">
                <h4 className="text-2xl font-black">{rec.ticker}</h4>
                <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Rasio R:R</p>
                  <p className="text-sm font-bold text-green-400">{rec.riskRewardRatio}</p>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{rec.reason}</p>
                
                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-100">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Entry</p>
                    <p className="font-bold text-slate-800">Rp {rec.entryPrice.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="text-center border-x border-slate-100">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Target</p>
                    <p className="font-bold text-blue-600">Rp {rec.targetProfit.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Stop Loss</p>
                    <p className="font-bold text-red-500">Rp {rec.stopLoss.toLocaleString('id-ID')}</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-2xl flex justify-between items-center">
                   <div>
                      <p className="text-xs text-blue-600 font-bold">Alokasi Pembelian</p>
                      <p className="text-lg font-black text-blue-900">{rec.recommendedLots} Lot</p>
                   </div>
                   <div className="text-right">
                      <p className="text-xs text-blue-600 font-bold">Est. Modal</p>
                      <p className="text-sm font-bold text-blue-900">Rp {(rec.entryPrice * 100 * rec.recommendedLots).toLocaleString('id-ID')}</p>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {recommendations.length === 0 && !loading && (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
           <p className="text-4xl mb-4">💡</p>
           <p className="text-slate-400 font-medium italic">Klik tombol di atas untuk melihat peluang cuan hari ini.</p>
        </div>
      )}
    </div>
  );
};

export default PortfolioPlanner;
