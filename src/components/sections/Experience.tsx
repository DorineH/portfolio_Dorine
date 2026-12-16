"use client";

import { Box, Typography } from "@mui/material";
import Section, { cardSx } from "../Section";

const experiences = [
  {
    role: "Développeuse web Node.js, en alternance",
    company: "Acensi France, Courbevoie",
    period: "Avril 2023 – septembre 2025 (2 ans et 4 mois)",
    bullets: [
      "Développement, documentation et sécurisation d’API REST en TypeScript (NestJS), avec TypeORM et PostgreSQL, en veillant à la qualité, à la maintenabilité et à la fiabilité des échanges de données (Swagger).",
      "Participation à la conception fonctionnelle de modules applicatifs orientés utilisateurs (logique plateforme).",
      "Mise en place de tests automatisés, unitaires et fonctionnels, pour garantir la fiabilité des parcours utilisateurs et la stabilité applicative (Cypress, Cucumber, Jest).",
      "Structuration d’interfaces web incluant profils utilisateurs, parcours de recherche et gestion de données métier.",
      "Sensibilisation à l’internationalisation (i18n) et à la structuration front-end pour des produits à vocation internationale.",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience" title="Parcours web">
      {experiences.map((e) => (
        <Box
          key={e.role}
          sx={{
            ...cardSx,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "300px 1fr" },
            gap: { xs: 2, md: 5 },
          }}
        >
          <Box>
            <Typography
              component="h3"
              sx={{ fontWeight: 800, lineHeight: 1.25, fontSize: { xs: 19, md: 22 } }}
            >
              {e.role}
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, color: "primary.main" }}>
              {e.company}
            </Typography>
            <Typography sx={{ fontSize: 15 }}>{e.period}</Typography>
          </Box>
          <Box
            component="ul"
            sx={{ m: 0, pl: 2.5, display: "grid", gap: 1.2, lineHeight: 1.55 }}
          >
            {e.bullets.map((b) => (
              <li key={b}>
                <Typography sx={{ fontSize: { xs: 15, md: 16 } }}>{b}</Typography>
              </li>
            ))}
          </Box>
        </Box>
      ))}
    </Section>
  );
}
