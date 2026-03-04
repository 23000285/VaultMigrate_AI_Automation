import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen sky-gradient p-6 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full text-center"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
          The Future of <span className="text-sky-600">Cloud Automation</span>
        </h1>
        <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
          SkyCloud empowers developers to deploy, manage, and scale infrastructure in seconds. 
          No complex scripts, just pure automation.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Zap, title: "Lightning Fast", desc: "Deploy resources in under 60 seconds." },
            { icon: Shield, title: "Secure by Default", desc: "Built-in encryption and access control." },
            { icon: Globe, title: "Global Reach", desc: "Deploy to any region with a single click." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 text-left"
            >
              <feature.icon className="w-10 h-10 text-sky-500 mb-4" />
              <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
              <p className="text-slate-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={() => navigate('/overview')}
          className="btn-primary flex items-center gap-2 mx-auto group"
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </motion.div>
    </div>
  );
};

export default About;
