import { motion } from "motion/react";
import { Award, Crown, Star, Shield } from "lucide-react";

interface WallOfHonorProps {
  language: "en" | "ar";
  onContinue: () => void;
}

const honorees = [
  {
    name: "Ahmed Al Qasimi",
    title: { en: "Ambassador of Al Qawasim Glory", ar: "سفير مجد القواسم" },
    icon: Crown,
    score: 350,
  },
  {
    name: "Fatima Hassan",
    title: { en: "Maritime History Explorer", ar: "مستكشف التاريخ البحري" },
    icon: Star,
    score: 340,
  },
  {
    name: "Mohammed Ali",
    title: { en: "Guardian of Heritage Memory", ar: "حارس ذاكرة التراث" },
    icon: Shield,
    score: 325,
  },
  {
    name: "Sarah Abdullah",
    title: { en: "Maritime History Explorer", ar: "مستكشف التاريخ البحري" },
    icon: Star,
    score: 315,
  },
  {
    name: "Omar Khalid",
    title: { en: "Guardian of Heritage Memory", ar: "حارس ذاكرة التراث" },
    icon: Shield,
    score: 300,
  },
  {
    name: "Layla Mohamed",
    title: { en: "Heritage Enthusiast", ar: "عاشق التراث" },
    icon: Award,
    score: 285,
  },
];

export function WallOfHonor({ language, onContinue }: WallOfHonorProps) {
  const t = {
    en: {
      title: "Wall of Honor",
      subtitle: "Celebrating Heritage Champions",
      points: "points",
      viewCertificate: "View My Certificate",
    },
    ar: {
      title: "جدار الشرف",
      subtitle: "تكريم أبطال التراث",
      points: "نقطة",
      viewCertificate: "عرض شهادتي",
    },
  };

  const text = t[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-block mb-4"
          >
            <Award className="w-16 h-16 text-[#C5A572]" />
          </motion.div>
          <h1 className="text-4xl font-bold text-[#C5A572] mb-2">{text.title}</h1>
          <p className="text-white/80 text-lg">{text.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {honorees.map((honoree, index) => {
            const Icon = honoree.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-[#C5A572]/30 hover:border-[#C5A572] transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-[#C5A572]/20 p-3 rounded-full">
                    <Icon className="w-6 h-6 text-[#C5A572]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-1">
                      {honoree.name}
                    </h3>
                    <p className="text-[#C5A572] text-sm mb-2">
                      {honoree.title[language]}
                    </p>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white/80 text-sm">
                        {honoree.score} {text.points}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-[#C5A572] to-[#D4A574] text-[#1B4965] py-5 rounded-xl font-bold text-lg shadow-xl"
        >
          {text.viewCertificate}
        </motion.button>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 1 }}
          className="absolute top-20 left-10 w-32 h-32 border-4 border-[#C5A572] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-20 right-10 w-24 h-24 border-4 border-[#C5A572] rounded-full"
        />
      </motion.div>
    </div>
  );
}
