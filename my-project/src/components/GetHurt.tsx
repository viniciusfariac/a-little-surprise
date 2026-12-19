import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Hurt from "./Hurt";
import Carrossel from "./Carousel";
import PaginaFoto from "./PhotoPage";
import type { Foto } from "../data/fotos";

export default function GetHurt() {
  const [carrosselAberto, setCarrosselAberto] = useState<boolean>(false);
  const [fotoAtual, setFotoAtual] = useState<Foto | null>(null);

  function escolherFoto(foto: Foto) {
    setFotoAtual(foto);          // abre a página da foto
    setCarrosselAberto(false);   // fecha o carrossel
  }

  return (
    <>
      <motion.main
        className="flex flex-col gap-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-center text-4xl font-bold text-white">
          Pegue o coração
        </h1>
        <Hurt onClick={() => setCarrosselAberto(true)} />
      </motion.main>

      {/* Página da foto */}
      <AnimatePresence mode="wait">
        {fotoAtual && (
          <PaginaFoto
            key={fotoAtual.id}
            foto={fotoAtual}
            onEscolherOutra={() => setCarrosselAberto(true)}
          />
        )}
      </AnimatePresence>

      {/* Carrossel (fica por cima da página da foto) */}
      <AnimatePresence>
        {carrosselAberto && (
          <Carrossel
            onFechar={() => setCarrosselAberto(false)}
            onEscolher={escolherFoto}
          />
        )}
      </AnimatePresence>
    </>
  );
}