import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', serviceRequested: 'Web Development', message: ''
  });
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });
    
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok) {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', company: '', email: '', serviceRequested: 'Web Development', message: '' });
      } else {
        setStatus({ submitting: false, success: false, error: data.error || 'Something went wrong.' });
      }
    } catch (error) {
      setStatus({ submitting: false, success: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-20 min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
          
          {/* Left Side - Typography & Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-12"
          >
            <div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
                Let's Build <br/> Your <span className="text-primary italic">Market.</span>
              </h1>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Whether you need a new website, aggressive marketing, or complete logistics management, our experts are ready to execute.
              </p>
            </div>
            
            <div className="space-y-8 pt-8 border-t border-white/10">
              <div className="group flex items-start">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300 mr-6">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-1">Direct Email</h3>
                  <p className="text-lg text-white font-medium">blackpearlonlineagency@gmail.com</p>
                </div>
              </div>
              
              <div className="group flex items-start">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300 mr-6">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-1">Global Phone</h3>
                  <p className="text-lg text-white font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="group flex items-start">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300 mr-6">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-1">Headquarters</h3>
                  <p className="text-lg text-white font-medium">100 Innovation Dr.<br/>Tech District, CA 90210</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8 md:p-12 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
              
              <h2 className="text-3xl font-bold mb-8 relative z-10">Request a Proposal</h2>
              
              {status.success && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-primary/20 border border-primary/50 text-primary px-6 py-4 rounded-xl mb-8 font-medium">
                  Message received. Our strategic team will be in touch within 24 hours.
                </motion.div>
              )}
              
              {status.error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-xl mb-8 relative z-10">
                  {status.error}
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text" name="name" required value={formData.name} onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Company</label>
                    <input
                      type="text" name="company" value={formData.company} onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                      placeholder="Acme Corp"
                    />
                  </div>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email" name="email" required value={formData.email} onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                    placeholder="john@example.com"
                  />
                </motion.div>
                
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Primary Interest</label>
                  <div className="relative">
                    <select
                      name="serviceRequested" value={formData.serviceRequested} onChange={handleChange}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none font-medium cursor-pointer"
                    >
                      <option value="Web Development" className="bg-black text-white">Web Development</option>
                      <option value="Mobile App Development" className="bg-black text-white">Mobile App Development</option>
                      <option value="Growth & Marketing" className="bg-black text-white">Growth & Marketing</option>
                      <option value="Operations & Logistics" className="bg-black text-white">Operations & Logistics</option>
                      <option value="Multiple/Other" className="bg-black text-white">Multiple / Other</option>
                    </select>
                    <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-400">
                      ▼
                    </div>
                  </div>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Project Details</label>
                  <textarea
                    name="message" required rows="4" value={formData.message} onChange={handleChange}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none font-medium"
                    placeholder="Describe your objectives..."
                  ></textarea>
                </motion.div>
                
                <motion.button
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  type="submit" disabled={status.submitting}
                  className={`w-full bg-white text-black font-bold text-lg py-4 rounded-xl transition-all flex items-center justify-center gap-3 mt-4 ${status.submitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary hover:shadow-[0_0_30px_rgba(230,213,184,0.3)]'}`}
                >
                  {status.submitting ? 'Transmitting...' : (
                    <>Send Request <ArrowRight size={20} /></>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
