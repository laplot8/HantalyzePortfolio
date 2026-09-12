"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="studio-hero wrap">
      {/* Topline Eyebrows */}
      <motion.div
        className="hero-topline"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow">
          <i /> Independent software &amp; digital studio
        </span>
        <span className="eyebrow hero-location">
          Based in Pakistan. Building beyond borders.
        </span>
      </motion.div>

      {/* Main Composition */}
      <div className="hero-composition">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Good ideas.
          <br />
          Extraordinary
          <br />
          <span className="serif">digital realities.</span>
        </motion.h1>

        <motion.div
          className="fluid-art"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
        >
          <div className="fluid-orbit orbit-one" />
          <div className="fluid-orbit orbit-two" />
          <div className="fluid-orbit orbit-three" />
          <span className="art-coordinate">H / FORM 001</span>
          <span className="art-caption">Clarity in every layer.</span>
        </motion.div>
      </div>

      {/* Lower Section (Bottom row + Disciplines) */}
      <div className="hero-lower">
        {/* Bottom Row */}
        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
        >
          <a href="#explore" className="scroll-cue" aria-label="Explore our approach">
            <ArrowDown size={18} />
          </a>
          <p>
            We turn complex challenges into thoughtful websites, software and digital experiences.
            Beautiful to use. Built to move your business forward.
          </p>
          <Link href="/contact" className="studio-button">
            <span>Start a project</span>
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

        {/* Disciplines Bar */}
        <motion.div
          className="hero-disciplines"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
        >
          <span>Strategy meets craft. Design meets engineering.</span>
          <span>Web · Mobile · Software · AI</span>
        </motion.div>
      </div>
    </section>
  );
}
