"use client";

import { Box } from "@mui/material";
import { motion, type Variants } from "framer-motion";

export const pastel = [
  "#f6c1d9", // rose
  "#cfe9ff", // bleu
  "#d7f7d9", // menthe
  "#fff3bf", // jaune
  "#e6d8ff", // lavande
  "#ffe0cc", // pêche
];

const wall: Variants = {
  hidden: {},
  show: (delay: number) => ({
    transition: { delayChildren: delay, staggerChildren: 0.07 },
  }),
};

// Chaque brique tombe puis s'emboîte avec un léger rebond.
const drop: Variants = {
  hidden: { y: -46, opacity: 0, rotate: -5 },
  show: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 520, damping: 24, mass: 0.8 },
  },
};

/** Mur de briques qui s'assemble quand il entre à l'écran. */
export default function Bricks({
  items,
  colorOffset = 0,
  sameColor = false,
  delay = 0,
  large = false,
}: {
  items: string[];
  colorOffset?: number;
  sameColor?: boolean;
  delay?: number;
  large?: boolean;
}) {
  return (
    <Box
      component={motion.ul}
      variants={wall}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      sx={{
        listStyle: "none",
        m: 0,
        p: 0,
        pt: "6px",
        display: "flex",
        flexWrap: "wrap",
        columnGap: "5px",
        rowGap: "9px",
      }}
    >
      {items.map((label, i) => {
        const bg =
          pastel[(colorOffset + (sameColor ? 0 : i)) % pastel.length];
        return (
          <Box
            component={motion.li}
            key={label}
            variants={drop}
            whileHover={{ y: -6, rotate: -2 }}
            sx={{
              position: "relative",
              bgcolor: bg,
              color: "#111",
              fontWeight: 700,
              fontSize: large ? { xs: 15, md: 17 } : { xs: 14, md: 15 },
              lineHeight: 1.3,
              px: large ? { xs: 1.8, md: 1.6 } : 1.6,
              py: large ? 1.1 : 0.8,
              borderRadius: "4px",
              boxShadow:
                "inset 0 -3px 0 rgba(70,38,9,0.14), 0 2px 0 rgba(70,38,9,0.22)",
              // Les tenons de la brique
              "&::before": {
                content: '""',
                position: "absolute",
                top: "-5px",
                left: "5px",
                right: "5px",
                height: "5px",
                backgroundImage: `linear-gradient(90deg, transparent 18%, color-mix(in srgb, ${bg} 86%, #5f412e) 18% 82%, transparent 82%)`,
                backgroundSize: "17px 5px",
                backgroundRepeat: "round no-repeat",
              },
            }}
          >
            {label}
          </Box>
        );
      })}
    </Box>
  );
}
