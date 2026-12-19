import { motion } from "motion/react";
import type { Bloco, Foto } from "../data/fotos";

interface PaginaFotoProps {
  foto: Foto;
  onEscolherOutra: () => void;
}

function BlocoFoto({ bloco, indice }: { bloco: Bloco; indice: number }) {
  const lado = bloco.lado ?? (indice % 2 === 0 ? "esquerda" : "direita");

  // Bloco só com texto
  if (!bloco.imagem) {
    return (
      <motion.p
        className="mx-auto max-w-2xl text-center text-lg leading-relaxed text-white/80"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        {bloco.texto}
      </motion.p>
    );
  }

  // Bloco com imagem + texto
  return (
    <motion.section
      className={`flex flex-col items-center gap-8 md:gap-12 ${
        lado === "direita" ? "md:flex-row-reverse" : "md:flex-row"
      }`}
      initial={{ opacity: 0, x: lado === "esquerda" ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      <img
        src={bloco.imagem}
        alt=""
        className="w-full rounded-2xl object-cover shadow-[0_0_40px_rgba(255,255,255,0.15)] md:w-1/2"
      />
      <p className="text-lg leading-relaxed text-white/80 md:w-1/2">
        {bloco.texto}
      </p>
    </motion.section>
  );
}

export default function PaginaFoto({
  foto,
  onEscolherOutra,
}: PaginaFotoProps) {
  return (
    <motion.div
      className="fixed inset-0 z-40 overflow-y-auto bg-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Botões sempre visíveis no topo */}
      <div className="fixed right-10 top-10 z-10 flex gap-2">
        <motion.button
          onClick={onEscolherOutra}
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Escolher outra foto
        </motion.button>
      </div>

      <div className="mx-auto flex max-w-5xl flex-col gap-20 px-6 py-24">
        <motion.header
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {foto.data && (
            <p className="text-sm uppercase tracking-widest text-white/50">
              {foto.data}
            </p>
          )}
          <h1 className="mt-2 text-4xl font-bold md:text-6xl [text-shadow:0_0_20px_rgba(255,255,255,0.5),0_0_40px_rgba(255,255,255,0.25)]">
            {foto.titulo}
          </h1>
        </motion.header>

        {foto.blocos.map((bloco, i) => (
          <BlocoFoto key={i} bloco={bloco} indice={i} />
        ))}
      </div>
    </motion.div>
  );
}