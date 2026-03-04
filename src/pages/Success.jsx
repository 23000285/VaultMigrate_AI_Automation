import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, ShieldAlert, LayoutDashboard, PlusCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Success = () => {
  const navigate = useNavigate();
  const { s3Config } = useApp();

  const isHighSecurity = s3Config?.encryption && s3Config?.blockPublicAccess;

  return (
    <div className="min-h-screen sky-gradient p-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-xl w-full p-10 text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle2 className="w-14 h-14" />
        </motion.div>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">Deployment Successful!</h1>
        <p className="text-slate-500 mb-8">
          Your Amazon S3 bucket <span className="font-mono text-sky-600 font-bold">"{s3Config?.bucketName}"</span> has been provisioned and is ready for use.
        </p>

        <div className="flex flex-col items-center mb-10">
          <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl border ${
            isHighSecurity 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
              : 'bg-amber-50 border-amber-200 text-amber-700'
          }`}>
            {isHighSecurity ? (
              <ShieldCheck className="w-6 h-6" />
            ) : (
              <ShieldAlert className="w-6 h-6" />
            )}
            <div className="text-left">
              <p className="text-xs font-bold uppercase tracking-wider">Security Status</p>
              <p className="font-bold">{isHighSecurity ? 'High Security Badge' : 'Standard Security Badge'}</p>
            </div>
          </div>
          {!isHighSecurity && (
            <p className="text-xs text-slate-400 mt-2 italic">Enable Encryption and Block Public Access for High Security Badge.</p>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/manage')}
            className="btn-primary flex items-center justify-center gap-2 group"
          >
            <span className="relative z-10 flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5" /> Manage Service
            </span>
          </button>
          <button 
            onClick={() => navigate('/services')}
            className="btn-secondary flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" /> Create Another
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Success;
