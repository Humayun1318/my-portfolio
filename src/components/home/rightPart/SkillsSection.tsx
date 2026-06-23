"use client";
import { motion } from "framer-motion";
import TechnicalSkills from "./skills/TechnicalSkills";
import Services from "./skills/Services";
import SoftSkills from "./skills/SoftSkills";

export default function SkillsSection() {
  return (
    <section className="mx-auto max-w-7xl px-1 py-6 sm:px-2 lg:px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
          <span className="from-primary via-violet-500 to-blue-600 bg-gradient-to-r bg-clip-text text-transparent">
            Professional Expertise
          </span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Holistic combination of technical excellence, design-focused development, and strong collaboration skills.
        </p>
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <TechnicalSkills />

        <div className="flex flex-col gap-4">
          <Services />
          <SoftSkills />
        </div>
      </div>
    </section>
  );
}
