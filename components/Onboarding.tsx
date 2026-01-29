
import React from 'react';
import { UserProfile } from '../types';

interface OnboardingProps {
  onSelectProfile: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onSelectProfile }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
      <div className="max-w-4xl w-full text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Stockbit Companion</h1>
        <p className="text-xl text-blue-100">Tentukan Fondasi Investasimu Sebelum Melangkah ke Pasar Modal</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {/* Investor Card */}
        <div 
          onClick={() => onSelectProfile(UserProfile.INVESTOR)}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl hover:bg-white/20 transition-all cursor-pointer group"
        >
          <div className="text-4xl mb-4">🏦</div>
          <h2 className="text-2xl font-bold mb-4">Investor</h2>
          <ul className="text-left space-y-3 text-blue-50 mb-8">
            <li className="flex items-start">
              <span className="mr-2">✓</span> Jangka Menengah - Panjang (Bulanan/Tahunan)
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span> Fokus Kinerja Bisnis & Fundamental
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span> Cocok untuk yang punya penghasilan rutin
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span> Lebih jarang transaksi, lebih tenang
            </li>
          </ul>
          <button className="w-full py-3 bg-white text-blue-700 font-bold rounded-xl group-hover:scale-105 transition-transform">
            Pilih Investor
          </button>
        </div>

        {/* Trader Card */}
        <div 
          onClick={() => onSelectProfile(UserProfile.TRADER)}
          className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl hover:bg-white/20 transition-all cursor-pointer group"
        >
          <div className="text-4xl mb-4">⚡</div>
          <h2 className="text-2xl font-bold mb-4">Trader</h2>
          <ul className="text-left space-y-3 text-blue-50 mb-8">
            <li className="flex items-start">
              <span className="mr-2">✓</span> Jangka Pendek (Harian/Mingguan)
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span> Fokus Momentum Harga & Volume
            </li>
            <li className="flex items-start">
              <span className="mr-2">✓</span> Butuh waktu untuk pantau chart setiap hari
            </li>
            <li className="flex items-start">
              <span className="mr-2">⚠</span> Risiko Tinggi: Tidak disarankan untuk pemula
            </li>
          </ul>
          <button className="w-full py-3 bg-white text-blue-700 font-bold rounded-xl group-hover:scale-105 transition-transform">
            Pilih Trader
          </button>
        </div>
      </div>
      
      <p className="mt-12 text-blue-200 text-sm italic">
        "Gunakan uang dingin. Jangan berinvestasi dengan uang kebutuhan pokok."
      </p>
    </div>
  );
};

export default Onboarding;
