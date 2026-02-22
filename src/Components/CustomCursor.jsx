import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <>
      {/* Main Solid Center Dot (Hard Cursor) */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-[#e57cd8] rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_#e57cd8]"
        animate={{ x: mousePosition.x - 6, y: mousePosition.y - 6 }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
      
      {/* Outer Glowing Ring (Aura) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#e57cd8] bg-[#e57cd8]/20 rounded-full pointer-events-none z-[9998]"
        animate={{ x: mousePosition.x - 20, y: mousePosition.y - 20 }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
      />
    </>
  );
}