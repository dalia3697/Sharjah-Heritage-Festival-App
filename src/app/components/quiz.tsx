import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, XCircle, Star } from "lucide-react";

interface QuizProps {
  language: "en" | "ar";
  onComplete: (score: number) => void;
}

const questions = {
  en: [
    {
      question: "What was the primary occupation of Al Qawasim people?",
      options: ["Farming", "Maritime trade and seafaring", "Mining", "Textile production"],
      correct: 1,
    },
    {
      question: "Which body of water was central to Al Qawasim maritime activities?",
      options: ["Mediterranean Sea", "Red Sea", "Arabian Gulf", "Black Sea"],
      correct: 2,
    },
    {
      question: "What was Sharjah known as during the Al Qawasim era?",
      options: ["Desert Rose", "Pearl of the Gulf", "Golden City", "Fortress of Sands"],
      correct: 1,
    },
  ],
  ar: [
    {
      question: "ما هي المهنة الرئيسية لشعب القواسم؟",
      options: ["الزراعة", "التجارة البحرية والملاحة", "التعدين", "إنتاج النسيج"],
      correct: 1,
    },
    {
      question: "أي مسطح مائي كان محورياً لأنشطة القواسم البحرية؟",
      options: ["البحر الأبيض المتوسط", "البحر الأحمر", "الخليج العربي", "البحر الأسود"],
      correct: 2,
    },
    {
      question: "بماذا كانت تعرف الشارقة خلال عصر القواسم؟",
      options: ["وردة الصحراء", "لؤلؤة الخليج", "المدينة الذهبية", "حصن الرمال"],
      correct: 1,
    },
  ],
};

export function Quiz({ language, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);

  const quizQuestions = questions[language];

  const t = {
    en: {
      title: "Heritage Quiz Challenge",
      question: "Question",
      of: "of",
      yourScore: "Your Score",
      points: "points",
      next: "Next Question",
      finish: "Finish Quiz",
      correct: "Correct!",
      incorrect: "Incorrect",
    },
    ar: {
      title: "تحدي اختبار التراث",
      question: "السؤال",
      of: "من",
      yourScore: "نقاطك",
      points: "نقطة",
      next: "السؤال التالي",
      finish: "إنهاء الاختبار",
      correct: "صحيح!",
      incorrect: "خطأ",
    },
  };

  const text = t[language];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    setShowResult(true);

    if (index === quizQuestions[currentQuestion].correct) {
      setScore(score + 100);
    }

    setAnsweredQuestions(answeredQuestions + 1);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      onComplete(score + (selectedAnswer === quizQuestions[currentQuestion].correct ? 100 : 0));
    }
  };

  const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correct;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1B4965] to-[#5FA8D3] p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#C5A572] mb-4">{text.title}</h1>
          <div className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <span className="text-white">
              {text.question} {currentQuestion + 1} {text.of} {quizQuestions.length}
            </span>
            <div className="flex items-center space-x-2 text-[#C5A572]">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold">{score} {text.points}</span>
            </div>
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6"
          >
            <p className="text-[#1B4965] text-xl font-semibold mb-6">
              {quizQuestions[currentQuestion].question}
            </p>

            <div className="space-y-3">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                  whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-4 rounded-xl text-left transition-all ${
                    selectedAnswer === null
                      ? "bg-white border-2 border-[#1B4965]/20 hover:border-[#1B4965] text-[#1B4965]"
                      : selectedAnswer === index
                      ? isCorrect
                        ? "bg-green-500 text-white border-2 border-green-600"
                        : "bg-red-500 text-white border-2 border-red-600"
                      : index === quizQuestions[currentQuestion].correct
                      ? "bg-green-500 text-white border-2 border-green-600"
                      : "bg-gray-200 text-gray-500 border-2 border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && selectedAnswer === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        {isCorrect ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <XCircle className="w-6 h-6" />
                        )}
                      </motion.div>
                    )}
                    {showResult &&
                      selectedAnswer !== index &&
                      index === quizQuestions[currentQuestion].correct && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          <CheckCircle className="w-6 h-6" />
                        </motion.div>
                      )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Next button */}
        {showResult && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-[#C5A572] to-[#D4A574] text-[#1B4965] py-4 rounded-xl font-bold text-lg shadow-xl"
          >
            {currentQuestion < quizQuestions.length - 1 ? text.next : text.finish}
          </motion.button>
        )}

        {/* Result feedback */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-4 p-4 rounded-xl text-center font-semibold ${
                isCorrect ? "bg-green-500/20 text-green-100" : "bg-red-500/20 text-red-100"
              }`}
            >
              {isCorrect ? text.correct : text.incorrect}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
