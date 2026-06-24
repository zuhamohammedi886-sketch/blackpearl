import React from 'react';
import { motion } from 'framer-motion';

const BlackPearlLogo = ({ scale = 1, className = "" }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={className} 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        fontFamily: 'Arial, sans-serif',
        userSelect: 'none',
        transform: `scale(${scale})`,
        transformOrigin: 'left center'
      }}
    >
      
      {/* --- Top Row: BLACK [Logo] PEARL --- */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        fontSize: '64px', 
        fontWeight: '900', 
        letterSpacing: '1px', 
        color: '#fff'
      }}>
        <motion.span 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          BLACK
        </motion.span>

        {/* Central SVG Graphic */}
        <motion.svg 
          width="90" 
          height="90" 
          viewBox="0 0 100 100" 
          style={{ margin: '0 -5px', position: 'relative', top: '-5px' }}
          whileHover={{ scale: 1.1, rotate: 10 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          {/* Arrow Path */}
          <motion.path 
            d="M 30 75 C -10 40, 30 10, 80 25" 
            fill="none" 
            stroke="#fff"
            strokeWidth="4.5" 
            strokeLinecap="round" 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          {/* Arrow Head */}
          <motion.polygon 
            points="73,15 90,28 73,35" 
            fill="#fff" 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, duration: 0.5 }}
          />
          
          <motion.g animate={{ y: [-2, 3, -2] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
            {/* Black Pearl */}
            <circle cx="55" cy="55" r="18" fill="#000" />
            
            {/* Pearl Highlights (Reflections) */}
            <motion.ellipse cx="48" cy="48" rx="6" ry="4" fill="#fff" transform="rotate(-30 48 48)" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }} />
            <motion.circle cx="63" cy="48" r="2.5" fill="#fff" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }} />
          </motion.g>
        </motion.svg>

        <motion.span
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          PEARL
        </motion.span>
      </div>

      {/* --- Bottom Row: BUSINESS - SOLUTION --- */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginTop: '-5px', 
          fontSize: '14px', 
          fontWeight: '600' 
        }}
      >
        {/* Business Text */}
        <span style={{ 
          marginRight: '15px', 
          color: '#fff', 
          letterSpacing: '10px' 
        }}>
          BUSINESS
        </span>
        
        {/* - Solution Badge */}
        <motion.span 
          whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
          style={{
            backgroundColor: '#e6d5b8', 
            color: '#1a1a1a',
            padding: '4px 12px',
            borderRadius: '6px',
            letterSpacing: '5px',
            display: 'inline-block'
          }}
        >
          - SOLUTION
        </motion.span>
      </motion.div>

    </motion.div>
  );
};

export default BlackPearlLogo;
