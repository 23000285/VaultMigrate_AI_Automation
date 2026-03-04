import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertTriangle, Check, X, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Confirm = () => {
  const navigate = useNavigate();
  const { s3Config } = useApp();

  if (!s3Config) {
    navigate('/config/s3');
    return null;
  }

  return (
    <div className="min-h-screen sky-gradient p-6 md:p-12 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card max-w-2xl w-full p-8"
      >
        <div className="flex items-center gap-4 mb-8 text-amber-600 bg-amber-50 p-4 rounded-2xl border border-amber-100">
          <AlertTriangle className="w-8 h-8 shrink-0" />
          <div>
            <h2 className="text-xl font-bold">Deployment Confirmation</h2>
            <p className="text-sm opacity-90">Please review your infrastructure details before proceeding.</p>
          </div>
        </div>

        <div className="space-y-6 mb-10">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/50 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Bucket Name</p>
              <p className="text-lg font-semibold text-slate-800">{s3Config.bucketName}</p>
            </div>
            <div className="p-4 bg-white/50 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Region</p>
              <p className="text-lg font-semibold text-slate-800">{s3Config.region}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Info className="w-4 h-4" /> Security & Features
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Versioning', value: s3Config.versioning },
                { label: 'Encryption', value: s3Config.encryption },
                { label: 'Static Hosting', value: s3Config.staticHosting },
                { label: 'Public Access Block', value: s3Config.blockPublicAccess }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  {item.value ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <X className="w-4 h-4 text-rose-500" />
                  )}
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-slate-600 font-medium">Are you sure you want to continue deployment?</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => navigate('/config/s3')}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <X className="w-5 h-5" /> Go Back
          </button>
          <button 
            onClick={() => navigate('/success')}
            className="btn-primary flex-1 flex items-center justify-center gap-2 group"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Check className="w-5 h-5" /> Continue Deployment
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Confirm;
