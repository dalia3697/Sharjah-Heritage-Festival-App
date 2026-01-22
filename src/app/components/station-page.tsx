import { motion } from "motion/react";
import { Play, ChevronRight } from "lucide-react";

interface StationPageProps {
  language: "en" | "ar";
  stationId: string;
  onStartChallenge: () => void;
}

const stationContent = {
  sharjah: {
    en: {
      title: "Sharjah - The Pearl of the Gulf",
      story: "Discover the rich maritime heritage of Sharjah, once a thriving port and center of trade under Al Qawasim rule. The city's strategic location made it a gateway between East and West.",
    },
    ar: {
      title: "الشارقة - لؤلؤة الخليج",
      story: "اكتشف التراث البحري الغني للشارقة، التي كانت ميناءً مزدهراً ومركزاً تجارياً في ظل حكم القواسم. جعل موقع المدينة الاستراتيجي منها بوابة بين الشرق والغرب.",
    },
  },
  rak: {
    en: {
      title: "Ras Al Khaimah - Fortress of the North",
      story: "Explore the powerful stronghold of Al Qawasim, where brave sailors departed on their journeys across the Arabian Gulf and Indian Ocean.",
    },
    ar: {
      title: "رأس الخيمة - حصن الشمال",
      story: "استكشف معقل القواسم القوي، حيث انطلق البحارة الشجعان في رحلاتهم عبر الخليج العربي والمحيط الهندي.",
    },
  },
};

export function StationPage({ language, stationId, onStartChallenge }: StationPageProps) {
  const content = stationContent[stationId as keyof typeof stationContent] || stationContent.sharjah;
  const text = content[language];

  const t = {
    en: {
      watchVideo: "Watch Story",
      startChallenge: "Start Challenge",
      video: "Historical Video",
    },
    ar: {
      watchVideo: "مشاهدة القصة",
      startChallenge: "ابدأ التحدي",
      video: "فيديو تاريخي",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D4A574] to-[#C4956C] p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="text-3xl font-bold text-[#1B4965] mb-6 text-center">
          {text.title}
        </h1>

        {/* Video placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative bg-[#1B4965]/20 rounded-2xl overflow-hidden mb-6 aspect-video"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-full shadow-2xl"
            >
              <Play className="w-12 h-12 text-[#1B4965]" />
            </motion.button>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg text-sm">
            {t[language].video}
          </div>
        </motion.div>

        {/* Story text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8"
        >
          <p className="text-[#1B4965] leading-relaxed text-lg">
            {text.story}
          </p>
        </motion.div>

        {/* Start challenge button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartChallenge}
          className="w-full bg-gradient-to-r from-[#1B4965] to-[#5FA8D3] text-white py-5 rounded-xl font-bold text-lg shadow-xl flex items-center justify-center space-x-2"
        >
          <span>{t[language].startChallenge}</span>
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </div>
  );
}
