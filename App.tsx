
import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import { getMacroUpdate } from './geminiService';

const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(UserProfile.NONE);
  const [macroData, setMacroData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const data = await getMacroUpdate();
        setMacroData(data);
      } catch (error) {
        console.error("Error fetching macro data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  if (profile === UserProfile.NONE) {
    return <Onboarding onSelectProfile={(p) => setProfile(p)} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar profile={profile} onReset={() => setProfile(UserProfile.NONE)} />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Dashboard profile={profile} macroData={macroData} />
      </main>
    </div>
  );
};

export default App;
