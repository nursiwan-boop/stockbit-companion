
import React from 'react';

interface MacroCardProps {
  data: any;
}

const MacroCard: React.FC<MacroCardProps> = ({ data }) => {
  if (!data) return <div className="animate-pulse bg-slate-200 h-64 rounded-3xl"></div>;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 bg-slate-900 text-white">
        <h3 className="text-lg font-bold flex items-center gap-2">
          🌍 Analisis Makro & Sektor
        </h3>
        <p className="text-slate-400 text-sm mt-1">Kondisi "Cuaca" Ekonomi Saat Ini</p>
      </div>
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl">
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">BI Rate</p>
            <p className="font-semibold text-slate-800">{data.biRateStatus}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl">
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Inflasi</p>
            <p className="font-semibold text-slate-800">{data.inflationStatus}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl col-span-2">
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Rupiah vs USD</p>
            <p className="font-semibold text-slate-800">{data.rupiahStatus}</p>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm text-slate-800 mb-3">Sektor Potensial:</h4>
          <div className="flex flex-wrap gap-2">
            {data.recommendedSectors.map((sector: string, i: number) => (
              <span key={i} className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                {sector}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed italic">
          "{data.summary}"
        </div>
      </div>
    </div>
  );
};

export default MacroCard;
