"use client";

import * as React from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { motion } from "framer-motion";

const links = [
  { label: "Compétences", id: "skills" },
  { label: "Parcours", id: "experience" },
  { label: "Projets", id: "projects" },
  { label: "Vente et boulangerie", id: "vente-boulangerie" },
  { label: "Formation", id: "education" },
  { label: "Certifs", id: "certifications" },
  { label: "Contact", id: "contact" },
];

/** Section actuellement au milieu de l'écran. */
function useActiveSection() {
  const [active, setActive] = React.useState("");
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return active;
}

export default function NavBar() {
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection();

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        bgcolor: "rgba(248,250,252,0.82)",
        backdropFilter: "blur(10px)",
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 1.5, px: { md: 4 } }}>
          <Avatar src="/avatar_portfolio.png" alt="" />
          <Typography
            component="a"
            href="#accueil"
            sx={{
              flexGrow: 1,
              fontWeight: 800,
              fontSize: 20,
              color: "inherit",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Dorine <span className="u-underline">Henry</span>
          </Typography>
          <Box component="nav" sx={{ display: { xs: "none", lg: "flex" } }}>
            {links.map((l) => (
              <Button
                key={l.id}
                href={`#${l.id}`}
                variant="text"
                color="inherit"
                aria-current={active === l.id ? "true" : undefined}
                sx={{ px: 1.6, position: "relative", whiteSpace: "nowrap" }}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-brick"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    style={{
                      position: "absolute",
                      inset: "3px 2px",
                      borderRadius: 4,
                      background: "#f6c1d9",
                      boxShadow: "inset 0 -3px 0 rgba(70,38,9,0.14)",
                      zIndex: -1,
                    }}
                  />
                )}
                {l.label}
              </Button>
            ))}
          </Box>
          <IconButton
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            sx={{ display: { lg: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 270, p: 2 }} onClick={() => setOpen(false)}>
          {links.map((l) => (
            <ListItemButton
              component="a"
              href={`#${l.id}`}
              key={l.id}
              selected={active === l.id}
              sx={{ borderRadius: "8px", fontWeight: 600, fontFamily: "fontFamily" }}
            >
              {l.label}
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
