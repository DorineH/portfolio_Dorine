"use client";

import { Box, Typography } from "@mui/material";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import AirportShuttleRoundedIcon from "@mui/icons-material/AirportShuttleRounded";
import IceSkatingRoundedIcon from "@mui/icons-material/IceSkatingRounded";
import BakeryDiningRoundedIcon from "@mui/icons-material/BakeryDiningRounded";
import Section from "../Section";
import { pastel } from "../Bricks";

// `move` : petit mouvement de l'icône au survol, propre à chaque activité.
const items = [
  {
    title: "Lecture",
    description: "Policier, suspense, thriller.",
    icon: <MenuBookRoundedIcon />,
    move: "rotateY(50deg)",
  },
  {
    title: "Voyage",
    description: "Road trip en van, découverte et liberté.",
    icon: <AirportShuttleRoundedIcon />,
    move: "translateX(22px)",
  },
  {
    title: "Patinage artistique",
    description: "Technique, grâce et persévérance.",
    icon: <IceSkatingRoundedIcon />,
    move: "translateX(14px) rotate(-18deg)",
  },
  {
    title: "Pâtisserie",
    description: "Création de pains et de pâtisseries.",
    icon: <BakeryDiningRoundedIcon />,
    move: "translateY(-5px) scale(1.22)",
  },
];

export default function CentreInteret() {
  return (
    <Section id="centreInteret" title="Loisirs">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "repeat(4, 1fr)" },
          gap: 3,
        }}
      >
        {items.map((it, i) => (
          <Box
            key={it.title}
            sx={{
              display: "flex",
              gap: 2,
              alignItems: "center",
              "& svg": {
                fontSize: 40,
                transition: "transform 450ms cubic-bezier(.3,1.5,.5,1)",
              },
              "@media (hover:hover) and (prefers-reduced-motion:no-preference)": {
                "&:hover svg": { transform: it.move },
              },
            }}
          >
            <Box
              aria-hidden
              sx={{
                flex: "0 0 76px",
                height: 76,
                borderRadius: "8px",
                display: "grid",
                placeItems: "center",
                bgcolor: pastel[i],
                color: "primary.main",
                overflow: "hidden",
              }}
            >
              {it.icon}
            </Box>
            <Box>
              <Typography component="h3" sx={{ fontWeight: 800, color: "primary.main" }}>
                {it.title}
              </Typography>
              <Typography sx={{ fontSize: 15.5, lineHeight: 1.4 }}>
                {it.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
