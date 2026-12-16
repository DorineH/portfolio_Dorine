"use client";

import { Box, Container, Link, Stack, Typography } from "@mui/material";
import { EMAIL, GITHUB, LINKEDIN } from "@/contact";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ mt: 4, py: 4, borderTop: (t) => `1px solid ${t.palette.divider}` }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
          sx={{ px: { md: 4 } }}
        >
          <Typography>© {new Date().getFullYear()} Dorine Henry</Typography>
          <Stack direction="row" spacing={3}>
            <Link href={`mailto:${EMAIL}`}>E-mail</Link>
            <Link href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </Link>
            <Link href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
