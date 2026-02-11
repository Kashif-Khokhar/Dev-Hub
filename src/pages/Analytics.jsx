import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const Analytics = () => {
  return (
    <div className="flex-1 min-h-screen p-4 md:p-8">
      <header className="mb-8 md:mb-12">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Analytics Overview</h1>
        <p className="text-slate-400 text-sm md:text-base">Track your project performance and team productivity.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
        {[
          { label: 'Active Users', value: '1,284', change: '+12%', icon: Users, color: 'indigo' },
          { label: 'Avg. Completion', value: '84%', change: '+5%', icon: Activity, color: 'emerald' },
          { label: 'Total Revenue', value: '$12,450', change: '+18%', icon: TrendingUp, color: 'purple' },
          { label: 'System Uptime', value: '99.9%', change: '-0.1%', icon: BarChart3, color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6">
            <div className={`p-2 bg-${stat.color}-500/10 rounded-lg w-fit mb-4`}>
              <stat.icon className={`w-5 h-5 text-${stat.color}-400`} />
            </div>
            <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <span className={`text-xs font-bold flex items-center ${stat.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.change}
                {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8 h-96 flex flex-col items-center justify-center text-center">
        <div className="bg-indigo-500/10 p-4 rounded-full mb-6">
          <BarChart3 className="w-12 h-12 text-indigo-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Performance Chart</h2>
        <p className="text-slate-400 max-w-sm">
          Detailed visual analytics and trend reports will be integrated here in the next update.
        </p>
      </div>
    </div>
  );
};

export default Analytics;
