"use client";

import * as React from "react";
import {
  Box,
  Button,
  ButtonBase,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import AndroidRoundedIcon from "@mui/icons-material/AndroidRounded";
import CardGiftcardRoundedIcon from "@mui/icons-material/CardGiftcardRounded";
import GrassRoundedIcon from "@mui/icons-material/GrassRounded";
import ProjectVideo from "./ProjectVideo";
import Section from "../Section";
import { pastel } from "../Bricks";

type CodeLink = { label: string; href: string };

const projects: Array<{
  title: string;
  icon: React.ReactNode;
  subtitle: string;
  desc: string | string[];
  tech: string[];
  video?:
    | { type: "url"; src: string; portrait?: boolean; poster?: string }
    | { type: "youtube"; id: string }
    | { type: "vimeo"; id: string };
  links: {
    demo?: string;
    /** Lien d'installation de l'appli ; le bouton reste masqué si vide. */
    download?: string;
    code?: CodeLink[];
  };
}> = [
  {
    title: "Calendrier de l’avent collaboratif",
    icon: <CardGiftcardRoundedIcon />,
    subtitle: "Projet perso, application mobile Android",
    desc: [
      "Une application pour partager un calendrier de l’avent en photos avec ses proches. On crée un canal ou on en rejoint un avec un code d’invitation, puis chaque membre y dépose une photo par jour.",
      "Les photos des autres restent cachées jusqu’à l’heure d’ouverture du canal, puis se déballent comme des cadeaux animés. Ce que j’ai réalisé :",
      "– application mobile en React Native avec Expo ;",
      "– API NestJS avec authentification JWT et base PostgreSQL (TypeORM, Supabase) ;",
      "– envoi des photos sur Cloudinary et déverrouillage à heure fixe ;",
      "– notifications push envoyées par une tâche planifiée ;",
      "– déploiement de l’API sur Render.",
    ],
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Supabase",
      "Cloudinary",
    ],
    video: {
      type: "url",
      src: "/video/calendrier_avent_demo.mp4",
      poster: "/video/calendrier_avent_affiche.jpg",
      portrait: true,
    },
    links: {
      // Coller ici le lien public de l'APK (profil EAS « preview »).
      download: "",
      code: [
        {
          label: "Front",
          href: "https://github.com/DorineH/evant-calendar-front",
        },
        {
          label: "Back",
          href: "https://github.com/DorineH/evant-calendar-back",
        },
      ],
    },
  },
  {
    title: "Agrégateur d’offres d’emploi LinkedIn",
    icon: <WorkRoundedIcon />,
    subtitle: "Projet perso",
    desc: [
      "Ce site centralise les dernières offres d’emploi publiées sur LinkedIn, avec un moteur de recherche.",
      "Un service n8n récupère automatiquement les nouvelles offres, les enregistre dans une base PostgreSQL et envoie des notifications Discord. Le back-end est en Python et le front-end en Vue.js.",
    ],
    tech: ["Vue.js", "Python", "PostgreSQL", "n8n", "Supabase"],
    links: {
      demo: "https://projet-linkedin-front.vercel.app/search",
      code: [
        {
          label: "Front",
          href: "https://github.com/DorineH/projet_linkedin_front",
        },
        {
          label: "Back",
          href: "https://github.com/DorineH/projet_linkedin_back",
        },
      ],
    },
  },
  {
    title: "PWA pour les relations à distance",
    icon: <FavoriteRoundedIcon />,
    subtitle: "Projet école",
    desc: [
      "Une application pour les couples à distance, menée de l’idée au MVP. Ce que j’ai réalisé :",
      "– choix de la stack technique et justification ;",
      "– gestion de projet : organisation, répartition des tâches, suivi, simulation de gestion d’équipe ;",
      "– maquettes et prototypage ;",
      "– stratégie de communication et marketing ;",
      "– budget du projet ;",
      "– développement du MVP avec Next.js, NestJS et MongoDB.",
    ],
    tech: ["Next.js", "NestJS", "MongoDB", "PWA"],
    video: {
      type: "url" as const,
      src: "/video/prototype_mvp_video_demo.mp4",
    },
    links: {
      demo: "#",
      code: [
        { label: "Repo Front", href: "https://github.com/DorineH/Then_app" },
        {
          label: "Repo Back",
          href: "https://github.com/DorineH/then-app-back",
        },
      ],
    },
  },
  // {
  //   title: "Générateur de recettes avec IA & CI/CD",
  //   subtitle: "Projet école – Modèle IA + pipeline CircleCI",
  //   desc: "Intégration d'un modèle IA, pipeline CI/CD automatisé (build, test, déploiement).",
  //   tech: ["Python", "CI/CD", "CircleCI", "Docker"],
  //   links: { demo: "#", code: "https://github.com/DorineH/fertilizer-project-compet-kaggle/blob/master/README.md" },
  // },
  {
    title: "Kaggle : Predicting Optimal Fertilizers",
    icon: <GrassRoundedIcon />,
    subtitle: "Projet école",
    desc: "Compétition Kaggle : optimisation d’un modèle LightGBM avec un pipeline complet (prétraitement, feature engineering, validation croisée).",
    tech: ["Python", "LightGBM", "Pandas"],
    links: {
      demo: "#",
      code: [
        {
          label: "Repo",
          href: "https://github.com/DorineH/fertilizer-project-compet-kaggle/blob/master/README.md",
        },
      ],
    },
  },
];

/** Dossier qui s'ouvre au survol ou au focus et laisse sortir ses feuilles. */
function FolderCard({
  color,
  title,
  icon,
  onClick,
}: {
  color: string;
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  const ease = "transform 420ms cubic-bezier(.3,1.4,.5,1)";
  const sheet = {
    position: "absolute",
    left: "9%",
    right: "9%",
    top: "14%",
    bottom: "8%",
    borderRadius: "6px",
    bgcolor: "#fff",
    border: "1px solid rgba(70,38,9,0.18)",
    transition: ease,
  } as const;
  const opened = {
    "& .flap": { transform: "rotateX(-38deg)" },
    "& .sheet-a": { transform: "translateY(-30%) rotate(-5deg)" },
    "& .sheet-b": { transform: "translateY(-20%) rotate(3deg)" },
  };

  return (
    <ButtonBase
      onClick={onClick}
      aria-haspopup="dialog"
      disableRipple
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        gap: 2,
        pt: 4,
        width: "100%",
        maxWidth: 270,
        fontFamily: "inherit",
        borderRadius: "12px",
        "@media (hover:hover)": { "&:hover": opened },
        "&.Mui-focusVisible": {
          ...opened,
          outline: "3px solid #5f412e",
          outlineOffset: 6,
        },
        "@media (prefers-reduced-motion:reduce)": {
          "& *": { transition: "none !important" },
        },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "10 / 7",
          perspective: 700,
        }}
      >
        {/* Dos du dossier et onglet */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "4px 14px 14px 14px",
            bgcolor: color,
            filter: "brightness(0.9)",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: -16,
              width: "42%",
              height: 18,
              borderRadius: "10px 10px 0 0",
              bgcolor: "inherit",
            },
          }}
        />
        <Box className="sheet-a" sx={sheet} />
        <Box
          className="sheet-b"
          sx={{
            ...sheet,
            backgroundImage:
              "repeating-linear-gradient(transparent 0 9px, rgba(70,38,9,0.16) 9px 11px)",
            backgroundClip: "content-box",
            p: "8px 14px",
          }}
        />
        {/* Rabat avant */}
        <Box
          className="flap"
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "72%",
            borderRadius: "12px",
            bgcolor: color,
            borderTop: "2px solid rgba(255,255,255,0.75)",
            boxShadow: "0 12px 24px rgba(70,38,9,0.18)",
            transformOrigin: "50% 100%",
            transition: ease,
            display: "grid",
            placeItems: "center",
            color: "primary.main",
            "& svg": { fontSize: { xs: 40, md: 54 } },
          }}
        >
          {icon}
        </Box>
      </Box>
      <Typography
        sx={{ textAlign: "center", fontWeight: 800, lineHeight: 1.3 }}
      >
        {title}
      </Typography>
    </ButtonBase>
  );
}

export default function Projects() {
  const [open, setOpen] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const active = activeIdx === null ? null : projects[activeIdx];

  const portrait = active?.video?.type === "url" && !!active.video.portrait;

  const handleOpen = (idx: number) => {
    setActiveIdx(idx);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    // option : laisser activeIdx pour éviter un flash lors de la fermeture
    // setActiveIdx(null);
  };

  return (
    <Section
      id="projects"
      title="Mes projets"
      intro="Ouvrez un dossier pour découvrir le projet et son code."
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2.5, md: 5 },
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          justifyItems: "center",
        }}
      >
        {projects.map((p, idx) => (
          <FolderCard
            key={p.title}
            title={p.title}
            icon={p.icon}
            color={pastel[idx % pastel.length]}
            onClick={() => handleOpen(idx)}
          />
        ))}
      </Box>

      {/* Popup “grande fenêtre” */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: "20px",
            overflow: "hidden",
          },
        }}
      >
        {/* Bandeau haut (rappel couleur dossier) */}
        <Box
          sx={{
            height: 14,
            background:
              activeIdx === null
                ? pastel[0]
                : pastel[activeIdx % pastel.length],
          }}
        />

        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
            pr: 1,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5 }}>
              {active?.title}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.75 }}>
              {active?.subtitle}
            </Typography>
          </Box>

          <IconButton aria-label="Fermer" onClick={handleClose}>
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <Stack
            direction={portrait ? { xs: "column", md: "row" } : "column"}
            spacing={portrait ? 4 : 2}
          >
            <ProjectVideo key={active?.title} video={active?.video} />
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                  Description
                </Typography>

                {Array.isArray(active?.desc) ? (
                  <Stack spacing={1}>
                    {active?.desc.map((line, i) => (
                      <Typography key={i}>{line}</Typography>
                    ))}
                  </Stack>
                ) : (
                  <Typography>{active?.desc}</Typography>
                )}
              </Box>

              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                  Technologies
                </Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {active?.tech?.map((t) => (
                    <Chip key={t} label={t} size="small" />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, flexWrap: "wrap", gap: 1 }} disableSpacing>
          {active?.links?.demo && active.links.demo !== "#" && (
            <Button
              href={active.links.demo}
              target="_blank"
              endIcon={<LaunchIcon />}
              variant="contained"
            >
              Démo
            </Button>
          )}

          {active?.links?.download && (
            <Button
              href={active.links.download}
              target="_blank"
              rel="noreferrer"
              endIcon={<AndroidRoundedIcon />}
              variant="contained"
            >
              Installer sur Android
            </Button>
          )}

          {active?.links?.code?.length
            ? active.links.code
                .filter((c) => c?.href && c.href !== "#")
                .map((c) => (
                  <Button
                    key={`${c.label}-${c.href}`}
                    href={c.href}
                    target="_blank"
                    endIcon={<CodeRoundedIcon />}
                    variant="outlined"
                  >
                    {c.label}
                  </Button>
                ))
            : null}

          <Box sx={{ flex: 1 }} />

          <Button onClick={handleClose}>Fermer</Button>
        </DialogActions>
      </Dialog>
    </Section>
  );
}
