"use client";

import { motion } from "framer-motion";

const BROWN = "#5f412e";
const spring = { type: "spring", stiffness: 120, damping: 15 } as const;

const SIGN = ["Chambre de pousse", "Four", "Vitrine", "Fermé"];
const INSIDE = ["#cfe9ff", "#ffb56b", "#fff3bf", "#e6d8ff"];

/** Illustration : les mêmes pains passent de la pousse au four, puis en vitrine. */
export default function BakeryScene({ step }: { step: number }) {
  const baked = step >= 1;
  const crust = baked ? "#c98645" : "#f6e3c4";
  const score = baked ? "#f3cf95" : "#dcc29a";

  const product = (i: number) => ({
    initial: false as const,
    animate: { scale: baked ? 1 : 0.68 },
    transition: { ...spring, delay: i * 0.12 },
    style: { originX: 0.5, originY: 1 },
  });
  const fill = (color: string) => ({
    initial: false as const,
    animate: { fill: color },
    transition: { duration: 1.1 },
  });

  return (
    <svg
      viewBox="0 0 520 350"
      role="img"
      aria-label={`Illustration de la boulangerie : ${SIGN[step]}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <defs>
        <clipPath id="bakery-window">
          <rect x="54" y="92" width="412" height="158" rx="8" />
        </clipPath>
      </defs>

      {/* Meuble */}
      <rect x="36" y="74" width="448" height="250" rx="14" fill={BROWN} />
      <rect x="60" y="324" width="40" height="16" fill={BROWN} />
      <rect x="420" y="324" width="40" height="16" fill={BROWN} />

      <g clipPath="url(#bakery-window)">
        <motion.rect
          x="54"
          y="92"
          width="412"
          height="158"
          initial={false}
          animate={{ fill: INSIDE[step] }}
          transition={{ duration: 0.8 }}
        />

        {/* Chaleur du four */}
        <motion.g
          initial={false}
          animate={{ opacity: step === 1 ? 1 : 0 }}
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        >
          {[130, 260, 390].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 150 q-9 -10 0 -20 t0 -20`}
              animate={step === 1 ? { y: [8, -8], opacity: [0, 1, 0] } : { y: 0 }}
              transition={
                step === 1
                  ? { duration: 1.5, repeat: 2, delay: i * 0.25 }
                  : { duration: 0.2 }
              }
            />
          ))}
        </motion.g>

        {/* Plaque */}
        <rect x="66" y="226" width="388" height="8" rx="3" fill="#9b725e" />

        {/* Baguette */}
        <motion.g {...product(0)}>
          <motion.rect x="74" y="190" width="132" height="36" rx="18" {...fill(crust)} />
          {[96, 124, 152].map((x) => (
            <motion.path
              key={x}
              d={`M${x} 214 q10 -18 26 -18 q-6 14 -26 18z`}
              {...fill(score)}
            />
          ))}
        </motion.g>

        {/* Croissant */}
        <motion.g {...product(1)}>
          <motion.path
            d="M212 226 C206 190 232 166 262 166 C292 166 318 190 312 226 C300 226 292 212 262 212 C232 212 224 226 212 226Z"
            {...fill(crust)}
          />
          <motion.g
            initial={false}
            animate={{ stroke: score }}
            transition={{ duration: 1.1 }}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M228 190 Q236 200 236 211" />
            <path d="M249 171 Q253 190 250 208" />
            <path d="M275 171 Q271 190 274 208" />
            <path d="M296 190 Q288 200 288 211" />
          </motion.g>
        </motion.g>

        {/* Boule */}
        <motion.g {...product(2)}>
          <motion.path
            d="M326 226 C322 184 350 162 384 162 C418 162 446 184 442 226Z"
            {...fill(crust)}
          />
          <motion.path
            d="M352 190 Q384 168 416 190 Q384 182 352 190Z"
            {...fill(score)}
          />
          <motion.path
            d="M350 210 Q384 188 418 210 Q384 202 350 210Z"
            {...fill(score)}
          />
        </motion.g>

        {/* Rideau de fermeture */}
        <motion.g
          initial={false}
          animate={{ y: step === 3 ? 0 : -170 }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
        >
          <rect x="54" y="92" width="412" height="158" fill="#e6d8ff" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x="54"
              y={108 + i * 19}
              width="412"
              height="3"
              fill={BROWN}
              opacity="0.22"
            />
          ))}
          <rect x="150" y="146" width="220" height="50" rx="6" fill="#fff" />
          <text
            x="260"
            y="178"
            textAnchor="middle"
            fontSize="21"
            fontWeight="700"
            fill={BROWN}
          >
            Caisse comptée
          </text>
        </motion.g>
      </g>

      {/* Enseigne */}
      <motion.text
        key={step}
        x="260"
        y="295"
        textAnchor="middle"
        fontSize="27"
        fontWeight="800"
        fill="#fff"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {SIGN[step]}
      </motion.text>

      {/* Store de la boutique */}
      <motion.g
        initial={false}
        animate={{ scaleY: step >= 2 ? 1 : 0.22 }}
        transition={spring}
        style={{ originX: 0.5, originY: 0 }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${20 + i * 60} 20 h60 v62 a30 22 0 0 1 -60 0z`}
            fill={i % 2 ? "#fff" : "#f6c1d9"}
            stroke={BROWN}
            strokeWidth="2"
          />
        ))}
      </motion.g>
      <rect x="14" y="10" width="492" height="14" rx="7" fill="#7b5b4c" />
    </svg>
  );
}
