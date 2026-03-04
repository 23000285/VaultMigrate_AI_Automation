import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Settings, CheckCircle, BarChart3, ArrowRight } from 'lucide-react';

const Overview = () => {
  const navigate = useNavigate();

  const steps = [
    { icon: Search, title: "Choose Cloud Service", desc: "Select from our curated list of enterprise cloud services." },
    { icon: Settings, title: "Infrastructure Requirements", desc: "Define your bucket names, regions, and security policies." },
    { icon: CheckCircle, title: "Confirm Deployment", desc: "Review your configuration and launch with one click." },
    { icon: BarChart3, title: "Manage Cloud Resource", desc: "Monitor health, scale up, or modify settings anytime." }
  ];

  return (
    <div className="min-h-screen sky-gradient p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900">How it Works</h2>
          <p className="text-slate-500 mt-2 text-lg">Follow these simple steps to automate your infrastructure.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex gap-6 items-start group hover:bg-white/80 transition-colors"
            >
              <div className="bg-sky-100 p-4 rounded-2xl text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                <step.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-end">
          <button 
            onClick={() => navigate('/services')}
            className="btn-primary flex items-center gap-2 group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Go to Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Overview;
