
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface ChecklistProps {
  profile: UserProfile;
}

const Checklist: React.FC<ChecklistProps> = ({ profile }) => {
  const investorItems = [
    "Pendapatan (Revenue) naik konsisten 3-5 tahun terakhir?",
    "Laba bersih (Net Income) positif dan stabil?",
    "Utang (Liabilities) wajar (DER < 1 lebih disukai)?",
    "ROE > 10-15%?",
    "Valuasi (PER/PBV) tidak kemahalan dibanding rata-rata industri?",
    "Bukan saham 'gorengan' dengan volume mencurigakan?",
    "Menggunakan uang dingin (tidak dipakai 1-3 tahun)?",
    "Punya alasan yang jelas untuk menjual nanti (bukan panik)?"
  ];

  const traderItems = [
    "Volume transaksi hari ini di atas rata-rata?",
    "Harga sedang berada di atas Support?",
    "Indikator (MACD/RSI) menunjukkan momentum positif?",
    "Sudah menentukan Target Price (TP)?",
    "Sudah menentukan batas Stop Loss (SL)?",
    "Rasio Risk to Reward minimal 1:2?",
    "Kondisi Makro mendukung (Rupiah & Suku Bunga stabil)?"
  ];

  const items = profile === UserProfile.INVESTOR ? investorItems : traderItems;
  const [checked, setChecked] = useState<boolean[]>(new Array(items.length).fill(false));

  const toggle = (index: number) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  const completedCount = checked.filter(c => c).length;
  const progress = (completedCount / items.length) * 100;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Checklist Sebelum Beli</h3>
          <p className="text-slate-500 text-sm">Jangan klik tombol 'BUY' sebelum centang semua poin ini.</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">{completedCount}/{items.length}</p>
          <p className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Terverifikasi</p>
        </div>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {items.map((item, i) => (
          <div 
            key={i} 
            onClick={() => toggle(i)}
            className={`p-4 rounded-xl border cursor-pointer flex items-center gap-4 transition-all ${
              checked[i] ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-white border-slate-100 hover:border-slate-300 text-slate-600'
            }`}
          >
            <div className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-colors ${
              checked[i] ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'
            }`}>
              {checked[i] && <span className="text-white text-xs">✓</span>}
            </div>
            <span className="font-medium">{item}</span>
          </div>
        ))}
      </div>

      {progress === 100 ? (
        <div className="p-6 bg-green-50 border-2 border-green-200 rounded-3xl text-center">
           <p className="text-3xl mb-2">🚀</p>
           <h4 className="text-green-800 font-bold text-lg">Analisis Selesai!</h4>
           <p className="text-green-700">Kamu sudah melakukan riset mendalam. Silakan eksekusi di aplikasi Stockbit dengan disiplin.</p>
        </div>
      ) : (
        <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-3xl text-center text-blue-600">
           Lengkapi checklist untuk meminimalkan risiko "gosong".
        </div>
      )}
    </div>
  );
};

export default Checklist;
