import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Database, ArrowLeft, Loader2, Shield, Globe, Lock, HardDrive } from 'lucide-react';
import { useApp } from '../context/AppContext';

const S3Config = () => {
  const navigate = useNavigate();
  const { setS3Config } = useApp();
  const [isDeploying, setIsDeploying] = useState(false);
  const [progress, setProgress] = useState(0);

  const [formData, setFormData] = useState({
    bucketName: '',
    region: 'ap-south-1',
    versioning: false,
    encryption: true,
    staticHosting: false,
    blockPublicAccess: true
  });

  const handleDeploy = async (e) => {
    e.preventDefault();
    setIsDeploying(true);
    
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 200));
    }

    setS3Config(formData);
    navigate('/confirm');
  };

  return (
    <div className="min-h-screen sky-gradient p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => navigate('/services')}
          className="flex items-center gap-2 text-slate-500 hover:text-sky-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Services
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-orange-100 p-3 rounded-xl">
              <Database className="w-8 h-8 text-orange-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">S3 Bucket Configuration</h2>
              <p className="text-slate-500">Configure your storage infrastructure</p>
            </div>
          </div>

          <form onSubmit={handleDeploy} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Bucket Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="my-awesome-bucket"
                  value={formData.bucketName}
                  onChange={e => setFormData({...formData, bucketName: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Region</label>
                <select 
                  value={formData.region}
                  onChange={e => setFormData({...formData, region: e.target.value})}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none"
                >
                  <option value="ap-south-1">ap-south-1 (Mumbai)</option>
                  <option value="us-east-1">us-east-1 (N. Virginia)</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { id: 'versioning', label: 'Enable Versioning', icon: HardDrive, desc: 'Keep multiple versions of objects' },
                { id: 'encryption', label: 'Enable Encryption', icon: Lock, desc: 'Server-side encryption (AES-256)' },
                { id: 'staticHosting', label: 'Static Hosting', icon: Globe, desc: 'Host a website from this bucket' },
                { id: 'blockPublicAccess', label: 'Block Public Access', icon: Shield, desc: 'Highest level of security' }
              ].map((opt) => (
                <label 
                  key={opt.id}
                  className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData[opt.id] 
                      ? 'bg-sky-50 border-sky-200 ring-1 ring-sky-200' 
                      : 'bg-white border-slate-100 hover:border-sky-200'
                  }`}
                >
                  <input 
                    type="checkbox"
                    className="mt-1 w-4 h-4 text-sky-600"
                    checked={formData[opt.id]}
                    onChange={e => setFormData({...formData, [opt.id]: e.target.checked})}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <opt.icon className={`w-4 h-4 ${formData[opt.id] ? 'text-sky-600' : 'text-slate-400'}`} />
                      <span className="font-semibold text-slate-800">{opt.label}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="pt-4">
              <AnimatePresence>
                {isDeploying && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 space-y-2"
                  >
                    <div className="flex justify-between text-sm font-medium text-sky-700">
                      <span>Provisioning Resources...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-sky-100 rounded-full h-2.5 overflow-hidden">
                      <motion.div 
                        className="bg-sky-600 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                type="submit" 
                disabled={isDeploying}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isDeploying ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Deploying Infrastructure...
                  </>
                ) : (
                  'Deploy to Cloud'
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default S3Config;
