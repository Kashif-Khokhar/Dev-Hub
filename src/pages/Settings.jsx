import React from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, Database } from 'lucide-react';

const Settings = () => {
  return (
    <div className="flex-1 min-h-screen p-8">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Configure your workspace and personal preferences.</p>
      </header>

      <div className="max-w-4xl space-y-6">
        {[
          { label: 'General', desc: 'Workspace name, logo and base URL', icon: Globe },
          { label: 'Notification', desc: 'Email, push and desktop alerts', icon: Bell },
          { label: 'Privacy & Security', desc: 'Password, 2FA and sessions', icon: Lock },
          { label: 'Database Settings', desc: 'MongoDB Atlas integration & sync', icon: Database },
        ].map((item, i) => (
          <div key={i} className="glass-card p-6 flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                <item.icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{item.label}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-lg text-sm font-bold border border-white/10 transition-all">
              Configure
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
