
import React, { useState } from 'react';

const StrategyDCA: React.FC = () => {
  const [monthlyAmount, setMonthlyAmount] = useState(1000000);
  const [years, setYears] = useState(5);
  const [returnRate, setReturnRate] = useState(12);

  const calculateTotal = () => {
    let total = 0;
    const monthlyReturn = returnRate / 100 / 12;
    const totalMonths = years * 12;
    for (let i = 0; i < totalMonths; i++) {
      total = (total + monthlyAmount) * (1 + monthlyReturn);
    }
    return total;
  };

  const totalInvested = monthlyAmount * 12 * years;
  const finalValue = calculateTotal();

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-bold text-slate-800">Strategi Menabung Saham (DCA)</h3>
        <p className="text-slate-500 text-sm">Investasi rutin setiap bulan tanpa peduli harga naik atau turun.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Tabungan Bulanan (Rp)</label>
            <input 
              type="range" min="100000" max="10000000" step="100000"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-lg font-bold text-blue-600 mt-2">Rp {monthlyAmount.toLocaleString('id-ID')}</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Durasi (Tahun)</label>
            <input 
              type="range" min="1" max="20" step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-lg font-bold text-blue-600 mt-2">{years} Tahun</p>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Asumsi Imbal Hasil Tahunan (%)</label>
            <input 
              type="range" min="1" max="25" step="1"
              value={returnRate}
              onChange={(e) => setReturnRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-lg font-bold text-blue-600 mt-2">{returnRate}%</p>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-center text-center">
          <p className="text-slate-400 text-sm mb-2 uppercase tracking-widest font-bold">Total Nilai Investasi</p>
          <p className="text-4xl md:text-5xl font-bold mb-6">Rp {Math.round(finalValue).toLocaleString('id-ID')}</p>
          
          <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 text-left">
            <div>
              <p className="text-slate-500 text-xs">Modal Terkumpul</p>
              <p className="font-bold">Rp {totalInvested.toLocaleString('id-ID')}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs">Potensi Keuntungan</p>
              <p className="font-bold text-green-400">+Rp {Math.round(finalValue - totalInvested).toLocaleString('id-ID')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800 text-sm">
        ⚠️ <strong>Penting:</strong> Angka di atas adalah simulasi. Pasar saham fluktuatif dan masa lalu tidak menjamin kinerja masa depan. Lakukan riset mandiri.
      </div>
    </div>
  );
};

export default StrategyDCA;
