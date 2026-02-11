import React from 'react';
import { Users as UsersIcon, UserPlus, Mail, Shield } from 'lucide-react';

const Team = () => {
  const members = [
    { name: 'Kashif Ali', role: 'Lead Developer', status: 'Online', avatar: 'KA' },
    { name: 'Sarah Chen', role: 'UI/UX Designer', status: 'In Meeting', avatar: 'SC' },
    { name: 'Alex Rivera', role: 'Full Stack Dev', status: 'Away', avatar: 'AR' },
  ];

  return (
    <div className="flex-1 min-h-screen p-4 md:p-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8 md:mb-12">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Team Members</h1>
          <p className="text-slate-400 text-sm md:text-base">Manage your collaborators and project permissions.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-bold shadow-lg shadow-indigo-500/20 text-sm md:text-base">
          <UserPlus className="w-5 h-5" />
          Invite Member
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {members.map((member, i) => (
          <div key={i} className="glass-card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500/20 border border-indigo-500/30 rounded-full flex items-center justify-center font-bold text-indigo-400">
              {member.avatar}
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold">{member.name}</h3>
              <p className="text-slate-400 text-sm">{member.role}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`w-2 h-2 rounded-full ${member.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
              <button className="text-slate-500 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
