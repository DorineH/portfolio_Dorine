"use client";

import { Box, Typography } from "@mui/material";
import Section, { cardSx } from "../Section";

const certifications = [
  { title: "PSPO I", text: "Professional Scrum Product Owner" },
  {
    title: "Label Handimanagement",
    text: "Sensibilisation au handicap et à l’inclusion",
  },
];

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
        }}
      >
        {certifications.map((c) => (
          <Box key={c.title} sx={{ ...cardSx, py: { xs: 2, md: 2.5 } }}>
            <Typography component="h3" sx={{ fontWeight: 800, fontSize: 19 }}>
              {c.title}
            </Typography>
            <Typography>{c.text}</Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
