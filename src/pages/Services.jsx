import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Database, Cpu, ArrowLeft } from 'lucide-react';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    { 
      id: 's3',
      icon: Database, 
      title: "Amazon S3 Storage", 
      desc: "Scalable object storage for any type of data. Perfect for backups, static sites, and media.",
      color: "text-orange-500",
      bg: "bg-orange-50"
    },
    { 
      id: 'ec2',
      icon: Cpu, 
      title: "Amazon EC2 Compute", 
      desc: "Secure and resizable compute capacity in the cloud. Launch virtual servers in minutes.",
      color: "text-orange-600",
      bg: "bg-orange-50"
    }
  ];

  return (
    <div className="min-h-screen sky-gradient p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate('/overview')}
          className="flex items-center gap-2 text-slate-500 hover:text-sky-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Overview
        </button>

        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-900">Select a Service</h2>
          <p className="text-slate-500 mt-2 text-lg">Choose the infrastructure component you want to automate.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col h-full"
            >
              <div className={`${service.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                <service.icon className={`w-10 h-10 ${service.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{service.desc}</p>
              
              <button 
                onClick={() => service.id === 's3' ? navigate('/config/s3') : alert('EC2 automation coming soon!')}
                className="btn-primary w-full group"
              >
                <span className="relative z-10">Configure Service</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
