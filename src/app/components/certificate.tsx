import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import QRCode from "qrcode";
import { Award, Download, Share2 } from "lucide-react";

interface CertificateProps {
  language: "en" | "ar";
  userName: string;
  score: number;
}

export function Certificate({ language, userName, score }: CertificateProps) {
  const qrCanvasRef = useRef<HTMLCanvasElement>(null);
  const [qrGenerated, setQrGenerated] = useState(false);

  useEffect(() => {
    if (qrCanvasRef.current) {
      const certificateUrl = `https://sharjah-heritage.ae/certificate/${userName.replace(/\s+/g, "-")}-${score}`;
      QRCode.toCanvas(qrCanvasRef.current, certificateUrl, {
        width: 150,
        margin: 1,
        color: {
          dark: "#1B4965",
          light: "#FFFFFF",
        },
      }).then(() => {
        setQrGenerated(true);
      });
    }
  }, [userName, score]);

  const getTitle = (score: number) => {
    if (score >= 350) {
      return {
        en: "Ambassador of Al Qawasim Glory",
        ar: "سفير مجد القواسم",
      };
    } else if (score >= 300) {
      return {
        en: "Maritime History Explorer",
        ar: "مستكشف التاريخ البحري",
      };
    } else {
      return {
        en: "Guardian of Heritage Memory",
        ar: "حارس ذاكرة التراث",
      };
    }
  };

  const title = getTitle(score);

  const t = {
    en: {
      certificate: "Certificate of Achievement",
      presented: "This certificate is proudly presented to",
      recognition: "In recognition of completing the Journey Through the Glory of Al Qawasim",
      festival: "Sharjah Heritage Festival 2026",
      score: "Achievement Score",
      title: "Honorary Title",
      date: "January 22, 2026",
      download: "Download",
      share: "Share",
      scan: "Scan to verify",
    },
    ar: {
      certificate: "شهادة إنجاز",
      presented: "تُمنح هذه الشهادة بكل فخر إلى",
      recognition: "تقديراً لإتمام رحلة عبر مجد القواسم",
      festival: "مهرجان الشارقة التراثي ٢٠٢٦",
      score: "نقاط الإنجاز",
      title: "اللقب الفخري",
      date: "٢٢ يناير ٢٠٢٦",
      download: "تحميل",
      share: "مشاركة",
      scan: "امسح للتحقق",
    },
  };

  const text = t[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D4A574] to-[#C4956C] p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        {/* Certificate */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-6 relative overflow-hidden">
          {/* Decorative borders */}
          <div className="absolute inset-4 border-4 border-[#C5A572] rounded-2xl opacity-50" />
          <div className="absolute inset-6 border-2 border-[#C5A572]/30 rounded-xl" />

          {/* Content */}
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="inline-block mb-4"
              >
                <Award className="w-20 h-20 text-[#C5A572]" />
              </motion.div>
              <h1 className="text-4xl font-bold text-[#1B4965] mb-2">
                {text.certificate}
              </h1>
              <div className="w-32 h-1 bg-[#C5A572] mx-auto rounded-full" />
            </div>

            {/* Presented to */}
            <div className="text-center mb-8">
              <p className="text-[#1B4965]/70 mb-4">{text.presented}</p>
              <h2 className="text-3xl font-bold text-[#1B4965] mb-6">{userName}</h2>
              <p className="text-[#1B4965]/80 leading-relaxed max-w-xl mx-auto">
                {text.recognition}
              </p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-[#C5A572]/10 rounded-xl p-6 text-center">
                <p className="text-[#1B4965]/70 text-sm mb-2">{text.score}</p>
                <p className="text-3xl font-bold text-[#1B4965]">{score}</p>
              </div>
              <div className="bg-[#C5A572]/10 rounded-xl p-6 text-center">
                <p className="text-[#1B4965]/70 text-sm mb-2">{text.title}</p>
                <p className="text-lg font-semibold text-[#1B4965]">
                  {title[language]}
                </p>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center mb-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: qrGenerated ? 1 : 0 }}
                className="bg-white p-4 rounded-xl shadow-lg mb-2"
              >
                <canvas ref={qrCanvasRef} />
              </motion.div>
              <p className="text-[#1B4965]/60 text-sm">{text.scan}</p>
            </div>

            {/* Footer */}
            <div className="text-center border-t-2 border-[#C5A572]/30 pt-6">
              <p className="text-[#1B4965] font-semibold">{text.festival}</p>
              <p className="text-[#1B4965]/60 text-sm">{text.date}</p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white text-[#1B4965] py-4 rounded-xl font-bold shadow-lg flex items-center justify-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>{text.download}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#1B4965] to-[#5FA8D3] text-white py-4 rounded-xl font-bold shadow-lg flex items-center justify-center space-x-2"
          >
            <Share2 className="w-5 h-5" />
            <span>{text.share}</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
