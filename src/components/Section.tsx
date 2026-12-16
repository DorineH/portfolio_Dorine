"use client";

import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

/**
 * Bloc de page commun : ancre, marges et titre.
 * Attention : la police des titres n'a pas de lettres accentuées.
 */
export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{ scrollMarginTop: 88, px: { xs: 0, md: 4 } }}
    >
      <Typography
        variant="h2"
        id={`${id}-title`}
        className="the-lego-movie-title"
        sx={{ mb: intro ? 1.5 : 3 }}
      >
        {title}
      </Typography>
      {intro && (
        <Typography sx={{ mb: 3, maxWidth: "62ch", fontSize: { md: 18 } }}>
          {intro}
        </Typography>
      )}
      {children}
    </Box>
  );
}

/** Style commun des cartes blanches. */
export const cardSx = {
  borderRadius: "20px",
  border: "1px solid rgba(70, 38, 9, 0.62)",
  bgcolor: "rgba(255,255,255,0.92)",
  p: { xs: 2.5, md: 4 },
} as const;
