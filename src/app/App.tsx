import { useState } from "react";
import { SplashScreen } from "@/app/components/splash-screen";
import { Registration } from "@/app/components/registration";
import { InteractiveMap } from "@/app/components/interactive-map";
import { StationPage } from "@/app/components/station-page";
import { Quiz } from "@/app/components/quiz";
import { TimeChallenge } from "@/app/components/time-challenge";
import { WallOfHonor } from "@/app/components/wall-of-honor";
import { Certificate } from "@/app/components/certificate";

type Screen =
  | "splash"
  | "registration"
  | "map"
  | "station"
  | "quiz"
  | "timeChallenge"
  | "wallOfHonor"
  | "certificate";

interface UserData {
  name: string;
  phone: string;
  consent: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [userData, setUserData] = useState<UserData>({
    name: "",
    phone: "",
    consent: false,
  });
  const [selectedStation, setSelectedStation] = useState<string>("");
  const [score, setScore] = useState(0);
  const [challengeTime, setChallengeTime] = useState(0);

  const handleLanguageSelect = (lang: "en" | "ar") => {
    setLanguage(lang);
    setCurrentScreen("registration");
  };

  const handleRegistrationComplete = (data: UserData) => {
    setUserData(data);
    setCurrentScreen("map");
  };

  const handleStationSelect = (stationId: string) => {
    setSelectedStation(stationId);
    setCurrentScreen("station");
  };

  const handleStartChallenge = () => {
    setCurrentScreen("quiz");
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setCurrentScreen("timeChallenge");
  };

  const handleTimeChallengeComplete = (time: number) => {
    setChallengeTime(time);
    setCurrentScreen("wallOfHonor");
  };

  const handleViewCertificate = () => {
    setCurrentScreen("certificate");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {currentScreen === "splash" && (
        <SplashScreen onSelectLanguage={handleLanguageSelect} />
      )}

      {currentScreen === "registration" && (
        <Registration
          language={language}
          onComplete={handleRegistrationComplete}
        />
      )}

      {currentScreen === "map" && (
        <InteractiveMap
          language={language}
          onSelectStation={handleStationSelect}
        />
      )}

      {currentScreen === "station" && (
        <StationPage
          language={language}
          stationId={selectedStation}
          onStartChallenge={handleStartChallenge}
        />
      )}

      {currentScreen === "quiz" && (
        <Quiz language={language} onComplete={handleQuizComplete} />
      )}

      {currentScreen === "timeChallenge" && (
        <TimeChallenge
          language={language}
          userName={userData.name}
          onComplete={handleTimeChallengeComplete}
        />
      )}

      {currentScreen === "wallOfHonor" && (
        <WallOfHonor language={language} onContinue={handleViewCertificate} />
      )}

      {currentScreen === "certificate" && (
        <Certificate
          language={language}
          userName={userData.name}
          score={score + challengeTime}
        />
      )}
    </div>
  );
}
