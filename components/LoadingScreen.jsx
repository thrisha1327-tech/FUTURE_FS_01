import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 text-slate-100"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
        className="h-20 w-20 rounded-full border-4 border-cyan-500/80 border-t-transparent"
      />
      <span className="sr-only">Loading</span>
    </motion.div>
  );
}

export default LoadingScreen;
