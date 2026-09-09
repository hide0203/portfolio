'use client'; // <-- Added so we can track the boot state

import { useState } from "react";
import BootLoader from "@/components/ui/BootLoader"; // <-- Added Import

import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Education } from "@/components/sections/Education";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const [bootComplete, setBootComplete] = useState(false); // <-- Boot state tracker

  return (
    <>
      {/* The loader sequence */}
      <BootLoader onComplete={() => setBootComplete(true)} />

      {/* Main content only renders after boot is complete */}
      {bootComplete && (
        <>
          <Header />
          <main>
            <Hero />
            <Experience />
            <Projects />
            <TechStack />
            <Education />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}