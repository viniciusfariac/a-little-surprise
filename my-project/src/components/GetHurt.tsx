import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Hurt from "./Hurt";
import Carrossel from "./Carousel";

export default function GetHurt() {
  const [carrosselAberto, setCarrosselAberto] = useState<boolean>(false);

  return (
    <>
      <motion.main
        className="flex flex-col gap-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl font-bold text-white text-center">
          Pegue o coração
        </h1>
        <Hurt onClick={() => setCarrosselAberto(true)} />
      </motion.main>

      <AnimatePresence>
        {carrosselAberto && (
          <Carrossel onFechar={() => setCarrosselAberto(false)} />
        )}
      </AnimatePresence>
    </>
  );
}