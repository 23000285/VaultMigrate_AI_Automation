import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Settings2, 
  Trash2, 
  Power, 
  Globe, 
  Upload, 
  Database, 
  MoreVertical,
  Search,
  Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const Manage = () => {
  const { s3Config, user } = useApp();
  const [notifications, setNotifications] = useState([]);

  const addNotification = (msg) => {
    setNotifications(prev => [msg, ...prev].slice(0, 5));
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-bounce';
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const actions = [
    { icon: Settings2, label: 'Modify Service', color: 'text-sky-600', bg: 'bg-sky-50' },
    { icon: Trash2, label: 'Delete Service', color: 'text-rose-600', bg: 'bg-rose-50' },
    { icon: Power, label: 'Terminate Resource', color: 'text-slate-600', bg: 'bg-slate-100' },
    { icon: Globe, label: 'Enable CDN', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { icon: Upload, label: 'Upload Files', color: 'text-violet-600', bg: 'bg-violet-50' }
  ];

  return (
    <div className="min-h-screen sky-gradient flex flex-col">
      <header className="glass-card rounded-none border-x-0 border-t-0 p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-sky-600 p-2 rounded-lg">
            <Database className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-slate-800">SkyCloud</span>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-3 py-2 gap-2">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search resources..." className="bg-transparent outline-none text-sm w-48" />
          </div>
          <div className="relative">
            <Bell className="w-6 h-6 text-slate-500 cursor-pointer hover:text-sky-600 transition-colors" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-white"></span>
            )}
          </div>
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">{user?.username || 'Guest'}</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-700 font-bold">
              {user?.username?.[0].toUpperCase() || 'G'}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1">Service Health Status</h2>
                  <p className="text-slate-500">Real-time monitoring for {s3Config?.bucketName}</p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-bold border border-emerald-100">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  Operational
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { label: 'Uptime', value: '99.99%', icon: Activity, color: 'text-emerald-500' },
                  { label: 'Requests', value: '1.2k / min', icon: Globe, color: 'text-sky-500' },
                  { label: 'Storage', value: '4.2 GB', icon: Database, color: 'text-violet-500' }
                ].map((stat, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <stat.icon className={`w-6 h-6 ${stat.color} mb-3`} />
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                    <p className="text-xl font-bold text-slate-800">{stat.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">Resource Configuration</h3>
              <div className="space-y-4">
                {[
                  { label: 'Bucket ARN', value: `arn:aws:s3:::${s3Config?.bucketName || 'example-bucket'}` },
                  { label: 'Region', value: s3Config?.region || 'ap-south-1' },
                  { label: 'Creation Date', value: new Date().toLocaleDateString() },
                  { label: 'Access Control', value: s3Config?.blockPublicAccess ? 'Private' : 'Public' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between py-3 border-b border-slate-100 last:border-0">
                    <span className="text-slate-500 font-medium">{item.label}</span>
                    <span className="text-slate-800 font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h3>
              <div className="space-y-3">
                {actions.map((action, i) => (
                  <button 
                    key={i}
                    onClick={() => addNotification(`${action.label} triggered successfully`)}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`${action.bg} ${action.color} p-2 rounded-lg`}>
                        <action.icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-slate-700 group-hover:text-sky-700">{action.label}</span>
                    </div>
                    <MoreVertical className="w-4 h-4 text-slate-300" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Manage;
