import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import BlackPearlLogo from './BlackPearlLogo';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Process', path: '/process' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-[100]" style={{ scaleX }} />
      <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}
    >
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500 ${scrolled ? 'px-4' : 'px-0'}`}>
        <div className={`flex justify-between items-center transition-all duration-500 ${scrolled ? 'glass rounded-full px-6 py-3 border border-white/10 shadow-2xl' : 'px-2 border-transparent'}`}>
          
          <Link to="/" className="relative z-10 block" style={{ width: '130px', height: '35px' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, transform: 'scale(0.3)', transformOrigin: 'top left' }}>
              <BlackPearlLogo />
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors group"
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div layoutId="navbar-indicator" className="absolute bottom-1 left-4 right-4 h-[2px] bg-primary rounded-full" />
                )}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary/50 rounded-full transition-all duration-300 group-hover:w-1/2 opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
          
          <div className="hidden md:block">
            <Link to="/contact" className="bg-white text-background px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,213,184,0.4)]">
              Let's Talk
            </Link>
          </div>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-white relative z-50"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 bg-background/95 z-40 flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-4xl font-bold tracking-tighter hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-white'}`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="pt-8"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-primary text-background px-8 py-4 rounded-full text-xl font-bold"
                >
                  Start a Project
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
    </>
  );
};

export default Navbar;
