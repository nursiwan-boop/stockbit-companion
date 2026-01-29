
import React from 'react';
import { UserProfile } from '../types';

interface SidebarProps {
  profile: UserProfile;
  onReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ profile, onReset }) => {
  return (
    <aside className="hidden lg:flex flex-col w-72 border-r border-slate-200 bg-white p-6 sticky top-0 h-screen overflow-y-auto">
      <div className="flex items-center gap-2 mb-12">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
          S
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800">StockbitGuide</span>
      </div>

      <nav className="flex-1 space-y-8">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Akun Profil</p>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
             <div className="text-2xl">{profile === UserProfile.INVESTOR ? '🏦' : '⚡'}</div>
             <div>
                <p className="text-sm font-bold text-slate-800">{profile}</p>
                <p className="text-xs text-slate-500">Mode {profile === UserProfile.INVESTOR ? 'Safe' : 'Active'}</p>
             </div>
          </div>
          <button 
            onClick={onReset}
            className="mt-2 text-xs text-blue-600 hover:underline px-2"
          >
            Ubah Profil
          </button>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Golden Rules</p>
          <ul className="space-y-4 text-sm text-slate-600 px-2">
            <li className="flex gap-2">
              <span className="text-blue-500 font-bold">1.</span>
              Gunakan uang dingin.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-500 font-bold">2.</span>
              Diversifikasi 3-5 sektor.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-500 font-bold">3.</span>
              Arahkan Makro → Mikro.
            </li>
            <li className="flex gap-2">
              <span className="text-blue-500 font-bold">4.</span>
              Hindari "pom-pom" forum.
            </li>
          </ul>
        </div>
      </nav>

      <div className="mt-auto pt-8">
        <div className="p-4 bg-blue-600 rounded-2xl text-white">
          <p className="text-xs font-bold mb-1 opacity-70">Butuh Bantuan?</p>
          <p className="text-sm font-medium leading-relaxed">Gunakan fitur Stockbit Tools: Laporan Keuangan & Rasio.</p>
        </div>
        <p className="text-[10px] text-slate-400 mt-4 text-center">v1.0.0 © 2024 Stockbit Companion</p>
      </div>
    </aside>
  );
};

export default Sidebar;
