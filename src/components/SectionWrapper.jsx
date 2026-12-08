import { motion } from 'framer-motion';

export default function SectionWrapper({ children, id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative mx-auto w-full max-w-[1350px] px-5 py-16 sm:px-6 md:px-10 md:py-24"
    >
      {children}
    </motion.section>
  );
}