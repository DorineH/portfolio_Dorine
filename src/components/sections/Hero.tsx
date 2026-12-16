"use client";

import { Avatar, Box, Button, Stack, Typography } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import GitHubIcon from "@mui/icons-material/GitHub";
import { motion } from "framer-motion";
import Bricks from "../Bricks";
import { GITHUB } from "@/contact";

export default function Hero() {
  return (
    <Box
      component="section"
      id="accueil"
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        gap: { xs: 3, md: 7 },
        flexDirection: { xs: "column", md: "row" },
        px: { xs: 0, md: 4 },
      }}
    >
      <motion.div
        initial={{ scale: 0.8, rotate: -8 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 14 }}
        style={{ flex: "0 0 auto" }}
      >
        <Avatar
          src="/photo_cv.jpg"
          alt="Portrait de Dorine Henry"
          sx={{
            width: { xs: 120, sm: 180, md: 270 },
            height: { xs: 120, sm: 180, md: 270 },
            border: (t) => `6px solid ${t.palette.primary.main}`,
          }}
        />
      </motion.div>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="h1" className="domino-title" sx={{ mb: 2 }}>
          Développeuse web full stack JavaScript et TypeScript
        </Typography>

        <Typography sx={{ mb: 3, maxWidth: "62ch", fontSize: { md: 18 } }}>
          Diplômée d’un Bac+5 en informatique, j’ai passé 2 ans et 4
          mois en alternance chez Acensi France à développer des applications
          web, de l’API à l’interface, tests compris. J’ai aussi
          travaillé en vente et en boulangerie. Je vis à Bar-le-Duc et je suis
          disponible immédiatement.
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Bricks
            large
            delay={0.35}
            items={[
              "Next.js",
              "React",
              "TypeScript",
              "NestJS",
              "PostgreSQL",
              "MongoDB",
              "Cypress",
              "Jest",
            ]}
          />
        </Box>

        <Stack
          direction="row"
          useFlexGap
          flexWrap="wrap"
          spacing={1.5}
        >
          <Button href="#contact">Me contacter</Button>
          <Button
            href="/Cv_Dorine_Henry.pdf"
            variant="outlined"
            endIcon={<DownloadIcon />}
          >
            Télécharger mon CV
          </Button>
          <Button
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            variant="outlined"
            endIcon={<GitHubIcon />}
          >
            GitHub
          </Button>
          <Button href="#vente-boulangerie" variant="outlined">
            Vente et boulangerie
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
