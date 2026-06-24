import React, { useEffect, useRef } from 'react';

const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      // Adjust star density based on screen area, limit to 1500 for performance
      const numStars = Math.min(Math.floor((canvas.width * canvas.height) / 1000), 1500); 
      for (let i = 0; i < numStars; i++) {
        // Size dictates parallax layer: smaller is slower
        const radius = Math.random() * 1.5;
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: radius,
          alpha: Math.random(),
          // Speed mapped to size for 3D parallax effect
          vx: (Math.random() * 0.1 - 0.05) * radius, // slight horizontal drift
          vy: (Math.random() * -0.2 - 0.1) * radius, // slow upward drift
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleDir: Math.random() > 0.5 ? 1 : -1
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        // Update position
        star.x += star.vx;
        star.y += star.vy;
        
        // Wrap around seamlessly
        if (star.x < 0) star.x = canvas.width;
        else if (star.x > canvas.width) star.x = 0;
        
        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width; // randomize x when wrapping
        } else if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }

        // Twinkle effect
        star.alpha += star.twinkleSpeed * star.twinkleDir;
        if (star.alpha <= 0.1) {
          star.alpha = 0.1;
          star.twinkleDir = 1; // start brightening
        } else if (star.alpha >= 1) {
          star.alpha = 1;
          star.twinkleDir = -1; // start dimming
        }

        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        // Using RGB values corresponding to the Creme primary hex #E6D5B8
        ctx.fillStyle = `rgba(230, 213, 184, ${star.alpha})`; 
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
};

export default Starfield;
