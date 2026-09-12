"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { servicesData } from "@/content/services";

export function Intro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="page-intro wrap">
      <Link href="/" className="eyebrow breadcrumb">
        Hantalyze <span>/</span> {label}
      </Link>
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h1>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      )}
    </section>
  );
}

export function Closing({ service }: { service?: string }) {
  return (
    <section className="closing section-navy">
      <div className="wrap">
        <span className="eyebrow">The next chapter starts with a conversation</span>
        <div>
          <h2>
            Something in mind?
            <br />
            <span className="serif">Let’s make it real.</span>
          </h2>
          <motion.div
            whileHover={{ scale: 1.08, rotate: -10 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Link
              className="round-link"
              href={service ? `/contact?service=${service}` : "/contact"}
              aria-label="Start a project"
            >
              <ArrowUpRight size={24} />
            </Link>
          </motion.div>
        </div>
        <p>A new product, a better platform, or a problem worth solving.</p>
      </div>
    </section>
  );
}

export function ServiceList() {
  return (
    <div className="service-list">
      {servicesData.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link className="service-row group" href={`/services/${s.slug}`}>
            <span className="eyebrow">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.shortDescription}</p>
            <ArrowUpRight className="service-row-arrow" size={20} />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export const stages = [
  [
    "Discover",
    "Ask better questions.",
    "We unpack your goals, your users and the friction holding you back. Together, we define what success should look like.",
    "A focused brief, clear priorities and an agreed scope.",
  ],
  [
    "Design",
    "Make the complex feel simple.",
    "We map the journeys, explore the visual direction and prototype the important interactions before committing to code.",
    "User flows, interface designs and an interactive prototype.",
  ],
  [
    "Build",
    "Craft it. Test it. Refine it.",
    "We develop in reviewable milestones, with regular demonstrations and testing across the devices your customers use.",
    "Working software, documented decisions and tested integrations.",
  ],
  [
    "Evolve",
    "A strong start. Room to grow.",
    "We prepare the release, hand over the knowledge and agree on what comes next. Your product should be yours to build on.",
    "Launch preparation, documentation and an agreed support plan.",
  ],
];

export function ProcessList({ full = false }: { full?: boolean }) {
  return (
    <div className="timeline-list">
      {stages.map((s, i) => (
        <motion.div
          className="timeline-row"
          key={s[0]}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="timeline-node">
            <div className="timeline-node-dot">0{i + 1}</div>
          </div>
          <div className="timeline-content">
            <h3>{s[1]}</h3>
            <p>{s[2]}</p>
            {full && (
              <p className="deliverable">
                <ArrowRight size={16} />
                {s[3]}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const chartHeights = [35, 52, 44, 72, 58, 80, 70, 95, 84, 100, 91, 112];

export function ProjectArt({ index = 0 }: { index?: number }) {
  if (index === 1) {
    return (
      <div className="project-art project-art-1" aria-hidden="true">
        <motion.div
          className="phone-art"
          whileHover={{ y: -4, rotate: -0.5 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="phone-notch" />
          <span className="mini-label">FIELDNOTES / CONCEPT</span>
          <h4>
            Out in the field.
            <br />
            Always in sync.
          </h4>
          <div className="map-art">
            <i />
            <b />
            <span />
          </div>
          <div className="phone-task">
            <span>Site inspection</span>
            <strong>Ready when you are ↗</strong>
          </div>
        </motion.div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="project-art project-art-2" aria-hidden="true">
        <div className="flow-art">
          <span className="mini-label">APPLIED INTELLIGENCE</span>
          <div className="flow-orb">h.</div>
          <div className="flow-line" />
          <div className="flow-options">
            <span>Knowledge</span>
            <span>Context</span>
            <span>Action</span>
          </div>
          <p>A clearer path from question to answer.</p>
        </div>
      </div>
    );
  }

  // Default index 0: Dashboard art with animated chart columns on viewport entrance
  return (
    <div className="project-art project-art-0" aria-hidden="true">
      <div className="dashboard-art">
        <aside>
          <b>h. / operations</b>
          <span>◉ Overview</span>
          <span>▦ Inventory</span>
          <span>↗ Dispatch</span>
          <span>◎ People</span>
          <small>WORKSPACE / CONCEPT</small>
        </aside>
        <div className="dashboard-main">
          <span className="mini-label">YOUR BUSINESS, CONNECTED</span>
          <h4>
            A little more clarity.
            <br />
            A lot less busywork.
          </h4>
          <div className="chart-art">
            {chartHeights.map((h, i) => (
              <motion.i
                key={i}
                style={{ height: h, transformOrigin: "bottom" }}
                initial={{ scaleY: 0.15, opacity: 0.3 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
          </div>
          <div className="dashboard-line">
            <span>Inventory →</span>
            <span>Orders →</span>
            <span>Insights ↗</span>
          </div>
        </div>
      </div>
    </div>
  );
}
