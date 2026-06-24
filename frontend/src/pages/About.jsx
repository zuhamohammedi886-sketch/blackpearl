import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Shield, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target size={32} className="text-primary" />,
      title: "Precision Execution",
      description: "We don't guess. Every strategy, line of code, and marketing campaign is backed by data and executed with ruthless precision."
    },
    {
      icon: <Zap size={32} className="text-primary" />,
      title: "Unrelenting Innovation",
      description: "Stagnation is death. We continuously push the boundaries of technology to ensure your market dominance."
    },
    {
      icon: <Shield size={32} className="text-primary" />,
      title: "Absolute Integrity",
      description: "Transparency is our foundation. We build lasting partnerships based on brutal honesty and measurable results."
    },
    {
      icon: <Users size={32} className="text-primary" />,
      title: "Synergistic Growth",
      description: "Your success is our success. We align our operations entirely with your scaling objectives."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen relative z-10"
    >
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Our Origin</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            Forging <span className="text-primary/80 italic">Legends.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            BlackPearl was born from a singular vision: to eliminate the friction between a great business and its maximum potential. We are the architects of your digital empire.
          </p>
        </motion.div>
      </div>

      {/* The Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="glass-card aspect-square rounded-[2rem] p-12 relative overflow-hidden flex flex-col justify-center border border-white/10">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
               <h3 className="text-3xl font-bold mb-6 text-white tracking-tight">The Problem We Solved</h3>
               <p className="text-gray-400 leading-relaxed font-light mb-6 text-lg">
                 Most agencies offer fragmented solutions. A website here, a marketing campaign there. This creates operational chaos and stunts growth.
               </p>
               <p className="text-gray-400 leading-relaxed font-light text-lg">
                 We realized that true scaling requires a unified front. By combining elite web development, aggressive marketing, and streamlined logistics under one roof, we created an unstoppable growth engine for modern B2B enterprises.
               </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Built for the <br/><span className="text-primary">Relentless.</span></h2>
            <p className="text-xl text-gray-400 font-light leading-relaxed">
              We partner with businesses that refuse to settle for mediocrity. Our team is composed of elite developers, masterful marketers, and operational experts who share a singular obsession: winning.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <motion.div whileHover={{ scale: 1.1, originX: 0 }} transition={{ type: "spring", stiffness: 300 }}>
                <h4 className="text-4xl font-black text-white mb-2">150+</h4>
                <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold">Markets Dominated</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, originX: 0 }} transition={{ type: "spring", stiffness: 300 }}>
                <h4 className="text-4xl font-black text-white mb-2">10x</h4>
                <span className="text-gray-500 uppercase tracking-widest text-xs font-semibold">Average ROI</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight mb-4">Our Core Values</h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">The principles that dictate every decision we make.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-10 rounded-3xl relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex gap-6">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{value.title}</h3>
                  <p className="text-gray-400 font-light leading-relaxed">{value.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default About;
