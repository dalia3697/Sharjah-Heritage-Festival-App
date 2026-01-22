import { motion } from "motion/react";
import { Globe } from "lucide-react";

interface SplashScreenProps {
  onSelectLanguage: (lang: "en" | "ar") => void;
}

export function SplashScreen({ onSelectLanguage }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-[#C5A572] mb-4">
          رحلة عبر مجد القواسم
        </h1>
        <h2 className="text-3xl font-bold text-white mb-2">
          Journey Through the Glory
        </h2>
        <h2 className="text-3xl font-bold text-white">
          of Al Qawasim
        </h2>
        <p className="text-white/80 mt-4 text-lg">Sharjah Heritage Festival</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 w-full max-w-md"
      >
        <div className="flex items-center justify-center mb-6">
          <Globe className="w-12 h-12 text-[#C5A572]" />
        </div>
        <h3 className="text-white text-xl font-semibold text-center mb-6">
          Select Your Language / اختر لغتك
        </h3>
        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectLanguage("en")}
            className="w-full bg-gradient-to-r from-[#C5A572] to-[#D4A574] text-[#1B4965] py-4 rounded-xl font-bold text-lg shadow-lg"
          >
            English
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectLanguage("ar")}
            className="w-full bg-white text-[#1B4965] py-4 rounded-xl font-bold text-lg shadow-lg"
          >
            العربية
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 text-center"
      >
        <p className="text-white/60 text-sm">
          Powered by Sharjah Heritage Institute
        </p>
      </motion.div>
    </div>
  );
}
