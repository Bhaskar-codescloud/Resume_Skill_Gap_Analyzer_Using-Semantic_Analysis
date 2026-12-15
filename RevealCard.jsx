import { motion } from "framer-motion";

export default function RevealCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`glass-panel rounded-3xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
