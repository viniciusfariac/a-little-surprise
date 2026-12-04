import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Intro from "./components/Intro";
import Hurt from "./components/Hurt";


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
        <motion.main
          className="flex flex-col gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl font-bold text-white text-center">Pegue o coração</h1>
          <Hurt/>
        </motion.main>
      )}
    </div>
  );
}