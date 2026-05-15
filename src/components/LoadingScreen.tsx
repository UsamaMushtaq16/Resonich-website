import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center"
            >
              <img 
                src="/resonich.png" 
                alt="Resonich Logo" 
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Brand name */}
            

            {/* Loading bar */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
              className="h-0.5 bg-gradient-to-r from-accent to-brand-purple rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
