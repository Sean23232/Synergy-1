import { useEffect } from 'react';
import { motion } from 'framer-motion';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.83, 0, 0.39, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F3F0]"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4"
      >
        <img 
          src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg" 
          alt="Synergy Direct Response" 
          className="h-16 md:h-24 w-auto drop-shadow-lg"
        />
      </motion.div>
    </motion.div>
  );
};
