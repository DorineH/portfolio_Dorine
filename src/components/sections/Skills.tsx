"use client";

import { Box, Typography } from "@mui/material";
import Bricks from "../Bricks";
import Section, { cardSx } from "../Section";

const groups = [
  {
    title: "Front-end",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js"],
  },
  { title: "Back-end", items: ["Node.js", "NestJS", "Python"] },
  {
    title: "Bases de données et ORM",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "TypeORM", "Sequelize"],
  },
  {
    title: "Tests et qualité",
    items: ["Cypress", "Cucumber", "Jest", "ESLint", "Prettier"],
  },
  { title: "Sécurité", items: ["JWT", "OAuth2"] },
  {
    title: "Cloud et déploiement",
    items: ["Docker", "Jenkins", "Vercel", "Render", "Microsoft Azure"],
  },
  {
    title: "Outils",
    items: ["Git", "VS Code", "Claude Code", "n8n", "Figma", "Notion"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" title="Stack technique">
      <Box
        component="dl"
        sx={{ ...cardSx, m: 0, display: "grid", gap: { xs: 3, md: 2.5 } }}
      >
        {groups.map((g, i) => (
          <Box
            key={g.title}
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "240px 1fr" },
              alignItems: "center",
              gap: { xs: 1, md: 3 },
            }}
          >
            <Typography
              component="dt"
              sx={{ fontWeight: 800, color: "primary.main", fontSize: 17 }}
            >
              {g.title}
            </Typography>
            <Box component="dd" sx={{ m: 0 }}>
              <Bricks items={g.items} colorOffset={i} sameColor />
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
