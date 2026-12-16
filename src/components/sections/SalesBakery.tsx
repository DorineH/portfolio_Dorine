"use client";

import * as React from "react";
import { Box, Button, ButtonBase, Typography } from "@mui/material";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import { useInView, useReducedMotion } from "framer-motion";
import Bricks from "../Bricks";
import Section, { cardSx } from "../Section";
import BakeryScene from "./BakeryScene";
import { PHONE, PHONE_HREF } from "@/contact";

const steps = [
  {
    title: "Pousse",
    text: "Mise en chambre de pousse des pains et des viennoiseries (produits surgelés).",
  },
  {
    title: "Cuisson",
    text: "Cuisson des pains, viennoiseries, quiches et focaccias, et préparation des sandwichs.",
  },
  {
    title: "Vente",
    text: "Vente des pains, viennoiseries et pâtisseries aux clients.",
  },
  {
    title: "Fermeture",
    text: "Nettoyage des locaux, comptage de la caisse et fermeture de la boulangerie.",
  },
];

const headSx = {
  fontWeight: 800,
  lineHeight: 1.25,
  fontSize: { xs: 19, md: 22 },
} as const;

export default function SalesBakery() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [step, setStep] = React.useState(0);
  const [auto, setAuto] = React.useState(true);

  // Une seule lecture automatique : pousse, cuisson, puis vente.
  React.useEffect(() => {
    if (!inView || !auto || reduced || step >= 2) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 1400 : 2800);
    return () => clearTimeout(t);
  }, [inView, auto, reduced, step]);

  const choose = (i: number) => {
    setAuto(false);
    setStep(i);
  };

  return (
    <Section
      id="vente-boulangerie"
      title="Vente et boulangerie"
      intro="Je me passionne pour la création de pains et de pâtisseries, et je souhaite en apprendre davantage sur le métier de la boulangerie."
    >
      <Box sx={{ display: "grid", gap: 3 }}>
        <Box
          sx={{
            ...cardSx,
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,1fr) minmax(0,1fr)" },
            alignItems: "center",
            gap: { xs: 3, md: 5 },
          }}
        >
          <div ref={ref}>
            <BakeryScene step={step} />
          </div>

          <Box>
            <Typography component="h3" sx={headSx}>
              Employée de boulangerie, vente et cuisson
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, color: "primary.main" }}>
              Boulangerie Intermarché, Saint-Pierre-du-Perray
            </Typography>
            <Typography sx={{ fontSize: 15, mb: 2 }}>
              Juin – début septembre 2021 (3 mois)
            </Typography>

            <Box
              component="ol"
              sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 0.5 }}
            >
              {steps.map((s, i) => (
                <li key={s.title}>
                  <ButtonBase
                    onClick={() => choose(i)}
                    aria-pressed={step === i}
                    sx={{
                      width: "100%",
                      justifyContent: "flex-start",
                      alignItems: "baseline",
                      textAlign: "left",
                      gap: 2,
                      px: 1.5,
                      py: 1.2,
                      borderRadius: "8px",
                      fontFamily: "inherit",
                      bgcolor: step === i ? "#ffe0cc" : "transparent",
                      transition: "background-color 250ms ease",
                      "&:hover": { bgcolor: step === i ? "#ffe0cc" : "#fff3bf" },
                      "&.Mui-focusVisible": {
                        outline: "3px solid #5f412e",
                      },
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{ fontWeight: 800, flex: "0 0 88px", color: "primary.main" }}
                    >
                      {s.title}
                    </Typography>
                    <Typography component="span" sx={{ fontSize: 15.5, lineHeight: 1.45 }}>
                      {s.text}
                    </Typography>
                  </ButtonBase>
                </li>
              ))}
            </Box>
            <Typography sx={{ mt: 1.5, px: 1.5, fontSize: 15 }}>
              J’ai aussi passé quelques semaines en magasin : mise en rayon et
              nettoyage avant l’arrivée des clients.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            ...cardSx,
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0,1fr)", md: "300px minmax(0,1fr)" },
            alignItems: "center",
            gap: { xs: 2, md: 5 },
          }}
        >
          <Box>
            <Typography component="h3" sx={headSx}>
              Vendeuse, job étudiant
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, color: "primary.main" }}>
              Go Sport, Carré Sénart
            </Typography>
            <Typography sx={{ fontSize: 15 }}>
              Octobre 2021 – mars 2023 (1 an et demi)
            </Typography>
          </Box>
          <Bricks
            large
            items={[
              "Conseil client",
              "Caisse",
              "Mise en rayon",
              "Étiquetage",
              "Facing",
              "Mise en gondole",
              "Stock",
              "Rangement",
            ]}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Button href={PHONE_HREF} startIcon={<PhoneRoundedIcon />}>
            M’appeler au {PHONE}
          </Button>
          <Typography>
            Disponible immédiatement autour de Bar-le-Duc, permis B.
          </Typography>
        </Box>
      </Box>
    </Section>
  );
}
