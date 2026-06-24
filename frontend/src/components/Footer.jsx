import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BlackPearlLogo from './BlackPearlLogo';

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="bg-[#1C1A18] pt-24 pb-12 border-t border-white/5 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-5">
            <Link to="/" className="block mb-6 relative" style={{ width: '220px', height: '60px' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, transform: 'scale(0.5)', transformOrigin: 'top left' }}>
                <BlackPearlLogo />
              </div>
            </Link>
            <p className="text-gray-400 mb-8 max-w-sm font-light leading-relaxed">
              Your complete growth partner. We build your online market, drive your marketing, and manage your logistics.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social, i) => (
                <motion.a 
                  whileHover={{ y: -5, scale: 1.1, rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.4 }}
                  key={social} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/50 transition-all duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-current" style={{ maskImage: 'url(https://unpkg.com/lucide-static@0.344.0/icons/hash.svg)', WebkitMaskImage: 'url(https://unpkg.com/lucide-static@0.344.0/icons/hash.svg)', maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskPosition: 'center' }}></div>
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2 md:col-start-7">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Services', 'Process', 'About Us'].map((item) => (
                <li key={item}>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link to={`/${item === 'Home' ? '' : item === 'About Us' ? 'about' : item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-white transition-colors relative group inline-block">
                      <span>{item}</span>
                      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Stay Updated</h3>
            <p className="text-gray-400 mb-6 font-light">Join our newsletter for insights on digital scaling and growth strategies.</p>
            <form className="flex relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-black/50 border border-white/10 rounded-full pl-6 pr-32 py-4 text-white focus:outline-none focus:border-primary transition-all font-light"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-white text-black px-6 rounded-full font-bold hover:bg-primary transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} BlackPearl Agency. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
