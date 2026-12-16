"use client";

import { Container, Stack } from "@mui/material";
import { MotionConfig } from "framer-motion";
import NavBar from "../components/NavBar";
import Hero from "../components/sections/Hero";
import Skills from "../components/sections/Skills";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import Education from "../components/sections/Education";
import Certifications from "../components/sections/Certification";
import SalesBakery from "../components/sections/SalesBakery";
import Contact from "../components/sections/Contact";
import Footer from "../components/Footer";
import CentreInteret from "@/components/sections/CentreInteret";

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <NavBar />
      <Container
        maxWidth="xl"
        sx={{ py: { xs: 4, md: 8 }, px: { xs: 2, md: 4 } }}
      >
        <Stack spacing={{ xs: 8, md: 12 }}>
          <Hero />
          <Skills />
          <Experience />
          <Projects />
          <SalesBakery />
          <Education />
          <Certifications />
          <CentreInteret />
          <Contact />
        </Stack>
      </Container>
      <Footer />
    </MotionConfig>
  );
}
