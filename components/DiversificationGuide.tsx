
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { UserProfile } from '../types';

interface DiversificationGuideProps {
  profile: UserProfile;
}

const DiversificationGuide: React.FC<DiversificationGuideProps> = ({ profile }) => {
  const data = [
    { name: 'Bank/Finansial', value: 40, color: '#2563eb' },
    { name: 'Consumer Staples', value: 30, color: '#059669' },
    { name: 'Energi/Infra', value: 30, color: '#d97706' },
  ];

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        🧩 Diversifikasi Ideal
      </h3>
      <p className="text-sm text-slate-500 mb-6">
        Jangan "All-in" di satu saham. Sebar risikomu di minimal 3-5 saham dari sektor berbeda.
      </p>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 space-y-3">
        <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg text-xs text-blue-800">
          <strong>Tips:</strong> Untuk {profile.toLowerCase()} pemula, fokuslah pada sektor perbankan karena stabilitas dividend dan pergerakan harga yang cenderung terukur.
        </div>
      </div>
    </div>
  );
};

export default DiversificationGuide;
