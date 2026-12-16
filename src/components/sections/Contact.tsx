"use client";

import * as React from "react";
import { Box, Button, Link, Stack, TextField, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Section, { cardSx } from "../Section";
import { EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_HREF } from "@/contact";

const facts = [
  {
    title: "Développement web",
    text: "CDI ou CDD, autour de Bar-le-Duc ou en télétravail complet",
  },
  {
    title: "Vente et boulangerie",
    text: "CDI, CDD ou intérim, autour de Bar-le-Duc",
  },
  { title: "Disponibilité", text: "Immédiate, permis B" },
  {
    title: "Langues",
    text: "Français (langue maternelle), anglais B2, allemand B2",
  },
];

export default function Contact() {
  const [email, setEmail] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "sent" | "error"
  >("idle");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subject, message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" title="Contact">
      <Box
        sx={{
          ...cardSx,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,7fr) minmax(0,5fr)" },
          gap: { xs: 4, md: 6 },
        }}
      >
        <Stack component="form" onSubmit={handleSend} spacing={2}>
          <Typography>
            Un poste à pourvoir, une question ? Écrivez-moi.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              fullWidth
              required
              label="Votre e-mail"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              label="Sujet"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </Stack>
          <TextField
            fullWidth
            required
            label="Message"
            multiline
            minRows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button
            type="submit"
            disabled={status === "loading"}
            size="large"
            sx={{ alignSelf: { sm: "flex-start" }, px: 5 }}
          >
            {status === "loading" ? "Envoi…" : "Envoyer"}
          </Button>
          <Box role="status">
            {status === "sent" && (
              <Typography sx={{ color: "#1b6b2f", fontWeight: 600 }}>
                Message envoyé. Merci, je vous réponds rapidement.
              </Typography>
            )}
            {status === "error" && (
              <Typography sx={{ color: "#b3123a", fontWeight: 600 }}>
                Le message n’est pas parti. Écrivez-moi directement à {EMAIL}.
              </Typography>
            )}
          </Box>
        </Stack>

        <Box>
          <Typography component="h3" sx={{ fontWeight: 800, fontSize: 22, mb: 2 }}>
            Ce que je recherche
          </Typography>
          <Box component="dl" sx={{ m: 0, display: "grid", gap: 1.5 }}>
            {facts.map((f) => (
              <Box key={f.title}>
                <Typography component="dt" sx={{ fontWeight: 700, color: "primary.main" }}>
                  {f.title}
                </Typography>
                <Typography component="dd" sx={{ m: 0 }}>
                  {f.text}
                </Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 3, overflowWrap: "anywhere", lineHeight: 1.9 }}>
            <Link href={`mailto:${EMAIL}`} sx={{ fontWeight: 700 }}>
              {EMAIL}
            </Link>
            <br />
            <Link href={PHONE_HREF} sx={{ fontWeight: 700 }}>
              {PHONE}
            </Link>
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <Button
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              startIcon={<LinkedInIcon />}
            >
              LinkedIn
            </Button>
            <Button
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              startIcon={<GitHubIcon />}
            >
              GitHub
            </Button>
          </Stack>
        </Box>
      </Box>
    </Section>
  );
}
