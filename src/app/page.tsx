"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Hero } from "@/components/home/hero";
import { Closing, ServiceList, ProcessList, ProjectArt } from "@/components/studio";
import { projectsData } from "@/content/projects";

// Reusable fade-up animation on scroll
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 01 — About Intro */}
      <section id="explore" className="studio-intro wrap section-space">
        <FadeUp>
          <span className="eyebrow">01 / A thoughtful digital partner</span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div>
            <h2>
              Ambitious by nature.
              <br />
              <span className="serif">Meticulous by design.</span>
            </h2>
            <p>
              Your next chapter deserves more than another template. We bring strategy, design and
              engineering together to create digital products that feel right—and work hard.
            </p>
            <Link className="text-link" href="/about">
              Meet Hantalyze <ArrowUpRight size={18} />
            </Link>
          </div>
        </FadeUp>
      </section>

      {/* 02 — Work */}
      <section className="work-section section-navy section-space">
        <div className="wrap">
          <FadeUp>
            <div className="section-title">
              <div>
                <span className="eyebrow">02 / Possibilities, made tangible</span>
                <h2>
                  A look at
                  <br />
                  <span className="serif">what&apos;s possible.</span>
                </h2>
              </div>
              <div>
                <p>
                  Concept explorations in software, mobile and applied AI. Illustrative interfaces,
                  not client commissions.
                </p>
                <Link className="text-link" href="/work">
                  Explore the studies <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="home-projects">
              {projectsData.slice(0, 2).map((p, i) => (
                <Link href={`/work/${p.slug}`} className="project-entry" key={p.slug}>
                  <ProjectArt index={i} />
                  <div className="project-caption">
                    <div>
                      <span className="eyebrow">{p.category} / Concept study</span>
                      <h3>
                        {i === 0
                          ? "Operations, brought together."
                          : "Built for the world outside."}
                      </h3>
                    </div>
                    <ArrowUpRight />
                  </div>
                </Link>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 03 — Services */}
      <section className="wrap section-space">
        <FadeUp>
          <div className="section-title">
            <div>
              <span className="eyebrow">03 / What we do</span>
              <h2>
                From first idea.
                <br />
                <span className="serif">To what&apos;s next.</span>
              </h2>
            </div>
            <p>
              One connected approach to your digital business. The right expertise, shaped around
              the challenge.
            </p>
          </div>
        </FadeUp>
        <ServiceList />
      </section>

      {/* 04 — Process / Approach */}
      <section className="approach-section section-space">
        <div className="wrap approach-grid">
          <FadeUp>
            <div>
              <span className="eyebrow">04 / How we work</span>
              <h2>
                Close collaboration.
                <br />
                <span className="serif">Considered execution.</span>
              </h2>
              <p>
                You stay close to the work. We keep the path clear—with shared priorities, visible
                progress and honest conversations.
              </p>
              <Link href="/process" className="text-link">
                Inside our process <ArrowUpRight size={18} />
              </Link>
            </div>
          </FadeUp>
          <ProcessList />
        </div>
      </section>

      {/* 05 — Principle Band */}
      <section className="principle-band-wrapper section-ink">
        <div className="wrap">
          <FadeUp>
            <div className="principle-band">
              <span className="eyebrow">The details make the difference</span>
              <p>
                Clarity. Craft. <span className="serif">Care.</span>
              </p>
              <span>
                In the interface.
                <br />
                In the code.
                <br />
                In the way we work.
              </span>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Closing CTA */}
      <Closing />
    </>
  );
}
