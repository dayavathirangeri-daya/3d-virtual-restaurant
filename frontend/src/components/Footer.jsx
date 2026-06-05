import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-cyan-500/20 py-10 px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-cyan-400 mb-4">Elite Flavors</h2>

        <p className="text-gray-400 mb-2">📍 Hyderabad, India</p>

        <p className="text-gray-400 mb-2">📞 +91 9876543210</p>

        <p className="text-gray-400 mb-6">📧 eliteflavours@gmail.com</p>

        <div className="flex justify-center gap-6 text-cyan-400 text-2xl mb-6">
          <span>📘</span>
          <span>📷</span>
          <span>🐦</span>
          <span>▶️</span>
        </div>

        <p className="text-gray-500 text-sm">
          © 2026 Eite Flavors. All Rights Reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;