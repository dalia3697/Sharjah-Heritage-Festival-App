import { useState } from "react";
import { motion } from "motion/react";
import { User, Phone, Award } from "lucide-react";

interface RegistrationProps {
  language: "en" | "ar";
  onComplete: (data: { name: string; phone: string; consent: boolean }) => void;
}

export function Registration({ language, onComplete }: RegistrationProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const t = {
    en: {
      title: "Quick Registration",
      subtitle: "Join the heritage journey",
      name: "Full Name",
      phone: "Phone Number",
      consent: "I agree to display my name on the Wall of Honor",
      continue: "Continue",
      namePlaceholder: "Enter your name",
      phonePlaceholder: "+971 XX XXX XXXX",
    },
    ar: {
      title: "تسجيل سريع",
      subtitle: "انضم إلى رحلة التراث",
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      consent: "أوافق على عرض اسمي على جدار الشرف",
      continue: "متابعة",
      namePlaceholder: "أدخل اسمك",
      phonePlaceholder: "+971 XX XXX XXXX",
    },
  };

  const text = t[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      onComplete({ name, phone, consent });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#D4A574] to-[#C4956C] flex flex-col p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full"
      >
        <div className="text-center mb-8">
          <Award className="w-16 h-16 text-[#1B4965] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#1B4965] mb-2">{text.title}</h1>
          <p className="text-[#1B4965]/70">{text.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <label className="block text-[#1B4965] font-semibold mb-2">
              {text.name}
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1B4965]/50" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={text.namePlaceholder}
                className="w-full bg-white/90 backdrop-blur-sm pl-12 pr-4 py-4 rounded-xl border-2 border-white focus:border-[#1B4965] outline-none transition-colors"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-[#1B4965] font-semibold mb-2">
              {text.phone}
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1B4965]/50" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={text.phonePlaceholder}
                className="w-full bg-white/90 backdrop-blur-sm pl-12 pr-4 py-4 rounded-xl border-2 border-white focus:border-[#1B4965] outline-none transition-colors"
                required
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-start space-x-3 bg-white/50 p-4 rounded-xl"
          >
            <input
              type="checkbox"
              id="consent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[#1B4965] text-[#1B4965] focus:ring-[#1B4965]"
            />
            <label
              htmlFor="consent"
              className="text-[#1B4965] text-sm cursor-pointer"
            >
              {text.consent}
            </label>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-[#1B4965] to-[#5FA8D3] text-white py-4 rounded-xl font-bold text-lg shadow-xl"
          >
            {text.continue}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
