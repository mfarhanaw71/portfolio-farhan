import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div 
      className="fixed inset-0 bg-[#050810] flex flex-col items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-5xl font-bold text-white sm:text-7xl">
        {progress > 100 ? 100 : progress}<span className="text-blue-500">%</span>
      </h1>
      <p className="text-gray-400 mt-4 text-sm tracking-widest">Memuat aset...</p>
    </motion.div>
  );
}