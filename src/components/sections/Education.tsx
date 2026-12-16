"use client";

import { Box, Typography } from "@mui/material";
import Section, { cardSx } from "../Section";

const schools = [
  {
    title: "Mastère Expert en Stratégie Digital Tech Lead (Bac+5), en alternance",
    org: "Digital Campus Paris",
    period: "2023 – 2025",
    details: "Architecture logicielle, gestion de projet, marketing digital.",
  },
  {
    title: "Licence 3 Informatique, parcours MIAGE (Bac+3)",
    org: "Université Paris-Saclay, Évry",
    period: "2019 – 2023",
    details:
      "Développement web, bases de données, architectures logicielles, comptabilité et gestion d’entreprise.",
  },
];

export default function Education() {
  return (
    <Section id="education" title="Formation">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {schools.map((s) => (
          <Box key={s.title} sx={cardSx}>
            <Typography
              component="h3"
              sx={{ fontWeight: 800, lineHeight: 1.25, fontSize: { xs: 18, md: 21 } }}
            >
              {s.title}
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: 600, color: "primary.main" }}>
              {s.org}
            </Typography>
            <Typography sx={{ fontSize: 15 }}>{s.period}</Typography>
            <Typography sx={{ mt: 1.5 }}>{s.details}</Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
