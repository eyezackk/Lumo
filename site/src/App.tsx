import { MotionConfig } from "motion/react";
import { Features } from "@/sections/Features";
import { Footer } from "@/sections/Footer";
import { GlowUp } from "@/sections/GlowUp";
import { Hero } from "@/sections/Hero";
import { Journey } from "@/sections/Journey";
import { Nav } from "@/sections/Nav";
import { Run } from "@/sections/Run";
import { Stack } from "@/sections/Stack";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Features />
        <GlowUp />
        <Journey />
        <Stack />
        <Run />
      </main>
      <Footer />
    </MotionConfig>
  );
}
