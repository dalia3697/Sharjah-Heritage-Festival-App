import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Timer, Trophy, Medal } from "lucide-react";

interface TimeChallengeProps {
  language: "en" | "ar";
  userName: string;
  onComplete: (time: number) => void;
}

const mockLeaderboard = [
  { name: "Ahmed Al Qasimi", time: 45, title: "Ambassador of Al Qawasim Glory" },
  { name: "Fatima Hassan", time: 52, title: "Maritime History Explorer" },
  { name: "Mohammed Ali", time: 58, title: "Guardian of Heritage Memory" },
  { name: "Sarah Abdullah", time: 63, title: "Maritime History Explorer" },
  { name: "Omar Khalid", time: 71, title: "Guardian of Heritage Memory" },
];

export function TimeChallenge({ language, userName, onComplete }: TimeChallengeProps) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const t = {
    en: {
      title: "Time Challenge",
      subtitle: "Complete the challenge within 60 seconds",
      start: "Start Challenge",
      timeLeft: "Time Left",
      seconds: "seconds",
      challenge: "Arrange these events in chronological order:",
      events: [
        "Formation of Al Qawasim confederation",
        "Establishment of Sharjah as major port",
        "Development of pearl diving industry",
        "Modern UAE formation",
      ],
      complete: "Complete Challenge",
      leaderboard: "Top Performers",
      yourTime: "Your Time",
    },
    ar: {
      title: "تحدي الوقت",
      subtitle: "أكمل التحدي في 60 ثانية",
      start: "ابدأ التحدي",
      timeLeft: "الوقت المتبقي",
      seconds: "ثانية",
      challenge: "رتب هذه الأحداث ترتيباً زمنياً:",
      events: [
        "تشكيل اتحاد القواسم",
        "إنشاء الشارقة كميناء رئيسي",
        "تطوير صناعة صيد اللؤلؤ",
        "تشكيل دولة الإمارات الحديثة",
      ],
      complete: "إنهاء التحدي",
      leaderboard: "أفضل المؤدين",
      yourTime: "وقتك",
    },
  };

  const text = t[language];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handleComplete = () => {
    setIsActive(false);
    setCompleted(true);
    const timeTaken = 60 - timeLeft;
    onComplete(timeTaken);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-8">
            <Trophy className="w-20 h-20 text-[#C5A572] mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">
              {text.yourTime}: {60 - timeLeft}s
            </h1>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-[#1B4965] mb-6 text-center">
              {text.leaderboard}
            </h2>
            <div className="space-y-3">
              {mockLeaderboard.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center justify-between p-4 rounded-xl ${
                    entry.name === userName
                      ? "bg-[#C5A572] text-white"
                      : "bg-white border-2 border-[#1B4965]/10"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 flex items-center justify-center">
                      {index === 0 && <Medal className="w-6 h-6 text-yellow-500" />}
                      {index === 1 && <Medal className="w-6 h-6 text-gray-400" />}
                      {index === 2 && <Medal className="w-6 h-6 text-amber-700" />}
                      {index > 2 && (
                        <span className="font-bold text-[#1B4965]">{index + 1}</span>
                      )}
                    </div>
                    <div>
                      <p className={`font-semibold ${entry.name === userName ? "text-white" : "text-[#1B4965]"}`}>
                        {entry.name}
                      </p>
                      <p className={`text-sm ${entry.name === userName ? "text-white/80" : "text-[#1B4965]/60"}`}>
                        {entry.title}
                      </p>
                    </div>
                  </div>
                  <span className={`font-bold ${entry.name === userName ? "text-white" : "text-[#1B4965]"}`}>
                    {entry.time}s
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#C5A572] mb-2">{text.title}</h1>
          <p className="text-white/80">{text.subtitle}</p>
        </div>

        {/* Timer */}
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6"
          animate={{ scale: timeLeft <= 10 && isActive ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 0.5, repeat: timeLeft <= 10 && isActive ? Infinity : 0 }}
        >
          <div className="flex items-center justify-center space-x-4">
            <Timer className={`w-8 h-8 ${timeLeft <= 10 ? "text-red-400" : "text-[#C5A572]"}`} />
            <span className={`text-5xl font-bold ${timeLeft <= 10 ? "text-red-400" : "text-white"}`}>
              {timeLeft}
            </span>
            <span className="text-white/80">{text.seconds}</span>
          </div>
        </motion.div>

        {/* Challenge content */}
        {!isActive ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleStart}
            className="w-full bg-gradient-to-r from-[#C5A572] to-[#D4A574] text-[#1B4965] py-5 rounded-xl font-bold text-lg shadow-xl"
          >
            {text.start}
          </motion.button>
        ) : (
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6">
            <p className="text-[#1B4965] font-semibold mb-4">{text.challenge}</p>
            <div className="space-y-3 mb-6">
              {text.events.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-4 rounded-xl border-2 border-[#1B4965]/20 cursor-move"
                >
                  <span className="text-[#1B4965]">{event}</span>
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-[#1B4965] to-[#5FA8D3] text-white py-4 rounded-xl font-bold shadow-xl"
            >
              {text.complete}
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
