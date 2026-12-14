import { useState } from "react";
import { AnimatePresence } from "motion/react";
import Intro from "./components/Intro";
import GetHurt from "./components/GetHurt";

export default function App() {
  const [mostrarIntro, setMostrarIntro] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-black h-full">
      <AnimatePresence>
        {mostrarIntro && (
          <Intro key="intro" onFim={() => setMostrarIntro(false)} />
        )}
      </AnimatePresence>

      {!mostrarIntro && (
        <GetHurt />
      )}
    </div>
  );
}