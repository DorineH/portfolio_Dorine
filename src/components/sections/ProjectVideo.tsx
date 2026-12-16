"use client";

import * as React from "react";
import { Box, Typography } from "@mui/material";
import { useReducedMotion } from "framer-motion";

type ProjectVideoProp =
  | { type: "url"; src: string; portrait?: boolean; poster?: string }
  | { type: "youtube"; id: string }
  | { type: "vimeo"; id: string };

function ProjectVideo({ video }: { video?: ProjectVideoProp }) {
  const reducedMotion = useReducedMotion();
  if (!video) return null;

  // Vidéo verticale d'application mobile, dans un cadre de téléphone
  if (video.type === "url" && video.portrait) {
    return (
      <Box
        component="figure"
        sx={{
          m: 0,
          alignSelf: { xs: "center", md: "flex-start" },
          width: 236,
          maxWidth: "100%",
          flex: "0 0 auto",
        }}
      >
        <Box
          sx={{
            p: "8px",
            borderRadius: "34px",
            bgcolor: "#5f412e",
            boxShadow: "0 12px 28px rgba(70,38,9,0.28)",
          }}
        >
          <Box
            component="video"
            src={video.src}
            poster={video.poster}
            aria-label="Démonstration de l’application, sans son"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            autoPlay={!reducedMotion}
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "540 / 1168",
              borderRadius: "26px",
              bgcolor: "#fff",
            }}
          />
        </Box>
        <Typography
          component="figcaption"
          sx={{ mt: 1.5, fontSize: 13.5, lineHeight: 1.4, textAlign: "center" }}
        >
          Démonstration avec des comptes et des images d’exemple.
        </Typography>
      </Box>
    );
  }

  if (video.type === "url") {
    return (
      <Box
        sx={{
          position: "relative",
          paddingTop: "56.25%", // 16:9
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 12px 32px rgba(0,0,0,0.15)",
        }}
      >
        <Box
          component="video"
          src={video.src}
          controls
          playsInline
          preload="metadata"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
    );
  }

  if (video.type === "youtube") {
    return (
      <Box
        sx={{
          position: "relative",
          paddingTop: "56.25%",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box
          component="iframe"
          src={`https://www.youtube.com/embed/${video.id}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </Box>
    );
  }

  if (video.type === "vimeo") {
    return (
      <Box
        sx={{
          position: "relative",
          paddingTop: "56.25%",
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <Box
          component="iframe"
          src={`https://player.vimeo.com/video/${video.id}`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </Box>
    );
  }

  return null;
}
export default ProjectVideo;
