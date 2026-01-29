
import React, { useState } from 'react';
import { UserProfile } from '../types';
import MacroCard from './MacroCard';
import StockAnalyzer from './StockAnalyzer';
import DiversificationGuide from './DiversificationGuide';
import StrategyDCA from './StrategyDCA';
import Checklist from './Checklist';
import PortfolioPlanner from './PortfolioPlanner';

interface DashboardProps {
  profile: UserProfile;
  macroData: any;
}

const Dashboard: React.FC<DashboardProps> = ({ profile, macroData }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'planner' | 'strategy' | 'checklist'>('analysis');

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header Info */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Halo, {profile === UserProfile.INVESTOR ? 'Investor Cerdas' : 'Trader Tangguh'} 👋
          </h1>
          <p className="text-slate-500">Berikut adalah panduan strategis Stockbit-mu hari ini.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
          Pasar Sedang Terbuka
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Macro & Sector */}
        <div className="lg:col-span-1 space-y-8">
          <MacroCard data={macroData} />
          <DiversificationGuide profile={profile} />
        </div>

        {/* Right Column: Main Tools */}
        <div className="lg:col-span-2 space-y-8">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 gap-4 md:gap-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {[
              { id: 'analysis', label: 'Analisis Saham' },
              { id: 'planner', label: 'Rekomendasi & Planner' },
              { id: 'strategy', label: 'Strategi DCA' },
              { id: 'checklist', label: 'Checklist Beli' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 px-2 font-semibold transition-colors ${
                  activeTab === tab.id 
                    ? 'border-b-2 border-blue-600 text-blue-600' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 min-h-[500px]">
            {activeTab === 'analysis' && <StockAnalyzer profile={profile} />}
            {activeTab === 'planner' && <PortfolioPlanner profile={profile} />}
            {activeTab === 'strategy' && <StrategyDCA />}
            {activeTab === 'checklist' && <Checklist profile={profile} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
