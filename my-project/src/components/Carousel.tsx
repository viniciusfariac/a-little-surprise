import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const modulos = import.meta.glob("/src/assets/fotos/*.{jpg,jpeg,png,webp}", {
    eager: true,
    query: "?url",
    import: "default",
});
const fotos = Object.values(modulos) as string[];

interface CarrosselProps {
    onFechar: () => void;
}

// direcao: 1 = indo para a próxima, -1 = voltando
const variantes = {
    entrar: (direcao: number) => ({
        x: direcao > 0 ? "100%" : "-100%",
        opacity: 0,
    }),
    centro: { x: 0, opacity: 1 },
    sair: (direcao: number) => ({
        x: direcao > 0 ? "-100%" : "100%",
        opacity: 0,
    }),
};

export default function Carrossel({ onFechar }: CarrosselProps) {
    const [[indice, direcao], setPagina] = useState<[number, number]>([0, 0]);
    
    // passo: +1 avança, -1 volta. O % faz voltar ao início/fim (loop)
    const mudar = useCallback(
        (passo: number) => {
            setPagina(([atual]) => [
                (atual + passo + fotos.length) % fotos.length,
                passo,
            ]);
        },
        [fotos.length]
    );

    // Teclado: setas e Esc
    useEffect(() => {
        const aoApertar = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") mudar(1);
            if (e.key === "ArrowLeft") mudar(-1);
            if (e.key === "Escape") onFechar();
        };
        window.addEventListener("keydown", aoApertar);
        return () => window.removeEventListener("keydown", aoApertar);
    }, [mudar, onFechar]);

    if (fotos.length === 0) return null;

    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onFechar} // clicar no fundo fecha
        >
            {/* Área da foto. stopPropagation evita fechar ao clicar nela */}
            <div
                className="relative h-[70vh] w-full max-w-3xl overflow-hidden rounded-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <AnimatePresence initial={false} custom={direcao}>
                    <motion.img
                        key={indice}
                        src={fotos[indice]}
                        alt={`Foto ${indice + 1}`}
                        className="absolute inset-0 h-full w-full object-contain"
                        custom={direcao}
                        variants={variantes}
                        initial="entrar"
                        animate="centro"
                        exit="sair"
                        transition={{ duration: 0.4 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.6}
                        onDragEnd={(_, info) => {
                            if (info.offset.x < -100) mudar(1);
                            else if (info.offset.x > 100) mudar(-1);
                        }}
                    />
                </AnimatePresence>

                <button
                    onClick={() => mudar(-1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-4 py-2 text-2xl text-white hover:bg-white/40"
                    aria-label="Foto anterior"
                >
                    ‹
                </button>
                <button
                    onClick={() => mudar(1)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/20 px-4 py-2 text-2xl text-white hover:bg-white/40"
                    aria-label="Próxima foto"
                >
                    ›
                </button>
            </div>

            {/* Bolinhas: uma para cada foto, geradas automaticamente */}
            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                {fotos.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setPagina([i, i > indice ? 1 : -1])}
                        className={`h-2.5 w-2.5 rounded-full transition ${i === indice ? "bg-white" : "bg-white/40"
                            }`}
                        aria-label={`Ir para a foto ${i + 1}`}
                    />
                ))}
            </div>

            <button
                onClick={onFechar}
                className="absolute right-4 top-4 text-3xl text-white"
                aria-label="Fechar"
            >
                ×
            </button>
        </motion.div>
    );
}