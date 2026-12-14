import { useEffect, useState } from "react";
import { motion } from "motion/react";

const sortear = (min: number, max: number) =>
  Math.random() * (max - min) + min;


interface CoracaoProps {
  onClick: () => void;
}

export default function Coracao({ onClick }: CoracaoProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const intervalo = setInterval(() => {
      setPos({ x: sortear(5, 90), y: sortear(5, 85) });
    }, 1500);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <motion.img
      src="/lego-coracao.png"
      alt="Coração"
      className="fixed left-0 top-0 h-20 w-20 cursor-pointer"
      animate={{ x: `${pos.x}vw`, y: `${pos.y}vh` }}
      transition={{ duration: 1, ease: "easeInOut" }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    />
  );
}