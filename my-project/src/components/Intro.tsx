import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

const frases: ReactNode[] = [
  <>Oi meu {" "}<span className="text-red-500">amor</span></>,
  <>Esse site foi feito{" "}<span className="text-purple-500">para você</span></>,
  <>Espero que voce{" "}<span className="text-red-500"> ame muito</span>{" "}ele</>,
  <>Igual{" "}<span className="text-purple-500">eu te amo muito</span></>,
 <>Boa sorte com o{" "}<span className="text-red-500"> coração </span>{" "}<img src="/lego-coracao.png" className="w-20 h-20"></img></>,
];

interface IntroProps {
  onFim: () => void;
}

export default function Intro({ onFim }: IntroProps) {
  const [indice, setIndice] = useState<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (indice < frases.length - 1) {
        setIndice(indice + 1);
      } else {
        onFim();
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [indice, onFim]);

  return (
    <motion.div
      className="fixed inset-0 grid place-items-center bg-black p-8 text-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={indice}
          className="text-[clamp(1.8rem,5vw,4rem)] font-bold text-white text-center [text-shadow:0_0_20px_rgba(255,255,255,0.5),0_0_40px_rgba(255,255,255,0.25),0_4px_10px_rgba(0,0,0,0.9)]"
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
          transition={{ duration: 0.8 }}
        >
          {frases[indice]}
        </motion.h1>
      </AnimatePresence>
    </motion.div>
  );
}