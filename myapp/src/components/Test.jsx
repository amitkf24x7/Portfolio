import { motion } from "framer-motion";

const Test = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Framer Motion Works
    </motion.div>
  );
};

export default Test;