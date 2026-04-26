import { useState, useEffect } from "react";
import Ripple from "@/components/magicui/ripple";
import PulsatingButton from "@/components/magicui/pulsating-button";
import AnimatedShinyText from "@/components/magicui/animated-shiny-text";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Ripple />
      
      <div className="z-10 flex flex-col items-center gap-8">
        <AnimatedShinyText className="text-4xl font-bold md:text-6xl">
          Clock App
        </AnimatedShinyText>
        
        <div className="rounded-2xl bg-white/10 px-12 py-8 backdrop-blur-md shadow-2xl border border-white/20">
          <p className="text-6xl md:text-8xl font-mono font-bold text-white tracking-wider">
            {formatTime(time)}
          </p>
        </div>
        
        <PulsatingButton onClick={() => setTime(new Date())}>
          Refresh Time
        </PulsatingButton>
      </div>
    </div>
  );
}

export default App;
