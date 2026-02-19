import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { MOCK_DASHBOARD_DATA } from '../constants';
import { ArrowUpRight, Users, CheckCircle, DollarSign, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const StatCard = ({ icon: Icon, label, value, sub, color }: any) => (
    <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
           <ArrowUpRight className="w-3 h-3 mr-1" /> {sub}
        </span>
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-1">{value}</h3>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-8 space-y-8 bg-slate-50">
      <div className="flex justify-between items-end">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Manager Overview</h1>
            <p className="text-slate-500">Real-time performance metrics for ClearRoad AI Agents</p>
        </div>
        <div className="text-right">
            <span className="text-sm font-medium text-slate-500">Live Agents Active</span>
            <div className="text-xl font-bold text-indigo-600">24 / 150</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={DollarSign} label="Est. Cost Savings (Mo)" value="$142,500" sub="+12%" color="bg-indigo-500" />
        <StatCard icon={CheckCircle} label="Promise to Pay (PTP)" value="68.4%" sub="+5.2%" color="bg-emerald-500" />
        <StatCard icon={Users} label="Accounts Serviced" value="1,240" sub="+8%" color="bg-blue-500" />
        <StatCard icon={Clock} label="Avg. Handle Time" value="3m 12s" sub="-45s" color="bg-violet-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Outcomes */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Call Outcomes (Weekly)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DASHBOARD_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="ptp" name="Promise to Pay" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="hardship" name="Hardship Plans" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Trend */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">Portfolio Risk Reduction</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_DASHBOARD_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Line type="monotone" dataKey="calls" name="Total Calls" stroke="#94a3b8" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="ptp" name="Resolution Rate" stroke="#4f46e5" strokeWidth={3} dot={{r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
