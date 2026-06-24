import React from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code, Rocket } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      id: "01",
      icon: <Search size={32} className="text-primary" />,
      title: "Discovery & Strategy",
      description: "We dive deep into your market, analyze competitors, and architect a comprehensive blueprint tailored to your scaling objectives."
    },
    {
      id: "02",
      icon: <PenTool size={32} className="text-primary" />,
      title: "Design & Prototyping",
      description: "Our award-winning design team crafts premium user interfaces that maximize conversion rates and perfectly represent your enterprise brand."
    },
    {
      id: "03",
      icon: <Code size={32} className="text-primary" />,
      title: "Engineering & Build",
      description: "We deploy scalable, high-performance tech stacks to build your digital assets with rigorous testing and zero-compromise precision."
    },
    {
      id: "04",
      icon: <Rocket size={32} className="text-primary" />,
      title: "Launch & Growth",
      description: "Post-deployment, we initiate aggressive growth marketing campaigns and optimize logistics for maximum impact and ROI."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="pt-32 pb-20 min-h-screen relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-24 relative">
        <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -top-10 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Methodology</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            The <span className="text-primary/80 italic">Blueprint.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Our step-by-step framework is engineered to eliminate guesswork, mitigate risk, and guarantee your market dominance.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-white/10 to-transparent md:-translate-x-1/2 z-0"></div>
          
          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} relative z-10`}
              >
                {/* Content Box */}
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="w-full md:w-1/2 glass-card p-10 rounded-[2rem] border border-white/5 relative group ml-20 md:ml-0"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]"></div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light text-lg">{step.description}</p>
                </motion.div>
                
                {/* Center Node */}
                <div className="absolute md:relative left-0 md:left-auto top-6 md:top-auto flex w-20 h-20 rounded-full glass border border-primary/30 items-center justify-center z-20 shadow-[0_0_30px_rgba(230,213,184,0.2)] shrink-0 bg-black">
                  <motion.div 
                    whileHover={{ rotate: [0, -15, 15, -15, 0], scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    {step.icon}
                  </motion.div>
                  <div className="absolute -top-8 text-primary/50 font-black text-2xl tracking-tighter hidden md:block">
                    {step.id}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 text-center glass-card p-16 rounded-[3rem] relative overflow-hidden border border-white/10 group"
        >
          <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-primary/20 transition-colors duration-700"></motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-50"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to execute the blueprint?</h2>
            <p className="text-gray-400 text-xl font-light mb-10 max-w-2xl mx-auto">
              Partner with BlackPearl and let's architect your industry takeover.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <a href="/contact" className="inline-block bg-primary text-background px-10 py-4 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(230,213,184,0.3)]">
                Start Your Project
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Process;
