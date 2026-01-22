import { motion } from "motion/react";
import { MapPin, Anchor } from "lucide-react";

interface InteractiveMapProps {
  language: "en" | "ar";
  onSelectStation: (stationId: string) => void;
}

const locations = [
  { id: "sharjah", name: { en: "Sharjah", ar: "الشارقة" }, x: 70, y: 60 },
  { id: "rak", name: { en: "Ras Al Khaimah", ar: "رأس الخيمة" }, x: 75, y: 45 },
  { id: "lengeh", name: { en: "Lengeh", ar: "لنجة" }, x: 60, y: 30 },
  { id: "qeshm", name: { en: "Qeshm", ar: "قشم" }, x: 50, y: 35 },
  { id: "bandar", name: { en: "Bandar Abbas", ar: "بندر عباس" }, x: 45, y: 25 },
];

export function InteractiveMap({ language, onSelectStation }: InteractiveMapProps) {
  const t = {
    en: {
      title: "The Great Al Qawasim Map",
      subtitle: "Explore historical locations and sea routes",
      selectLocation: "Select a location to begin your journey",
    },
    ar: {
      title: "خريطة القواسم العظيمة",
      subtitle: "استكشف المواقع التاريخية والطرق البحرية",
      selectLocation: "اختر موقعاً لبدء رحلتك",
    },
  };

  const text = t[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold text-[#C5A572] mb-2">{text.title}</h1>
        <p className="text-white/80">{text.subtitle}</p>
      </motion.div>

      <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-2xl mx-auto aspect-[4/3]">
        {/* Sea routes - connecting lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
          <motion.path
            d="M 45% 25% Q 50% 30%, 60% 30%"
            stroke="#C5A572"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <motion.path
            d="M 60% 30% Q 65% 40%, 70% 60%"
            stroke="#C5A572"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.7 }}
          />
          <motion.path
            d="M 70% 60% L 75% 45%"
            stroke="#C5A572"
            strokeWidth="2"
            fill="none"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.9 }}
          />
        </svg>

        {/* Locations */}
        {locations.map((location, index) => (
          <motion.div
            key={location.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            className="absolute"
            style={{ left: `${location.x}%`, top: `${location.y}%` }}
          >
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelectStation(location.id)}
              className="relative group"
            >
              <div className="absolute -inset-2 bg-[#C5A572] rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative bg-white p-3 rounded-full shadow-xl">
                <MapPin className="w-6 h-6 text-[#1B4965]" />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-lg text-sm font-semibold text-[#1B4965] opacity-0 group-hover:opacity-100 transition-opacity">
                {location.name[language]}
              </div>
            </motion.button>
          </motion.div>
        ))}

        {/* Decorative anchor */}
        <motion.div
          initial={{ opacity: 0, rotate: -180 }}
          animate={{ opacity: 0.2, rotate: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-4 right-4"
        >
          <Anchor className="w-16 h-16 text-white" />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-white/70 mt-6"
      >
        {text.selectLocation}
      </motion.p>
    </div>
  );
}
