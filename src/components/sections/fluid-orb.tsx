"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Hantalyze Signal Core
 *
 * Self-contained hero visual. Replace only:
 *   src/components/sections/fluid-orb.tsx
 *
 * Uses the existing real Hantalyze asset:
 *   /public/brand/logo-mark.png
 */
export function FluidOrb() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const x = useSpring(pointerX, { stiffness: 95, damping: 20, mass: 0.7 });
  const y = useSpring(pointerY, { stiffness: 95, damping: 20, mass: 0.7 });

  const rotateX = useTransform(y, [-24, 24], [5.5, -5.5]);
  const rotateY = useTransform(x, [-24, 24], [-5.5, 5.5]);
  const lensX = useTransform(x, [-24, 24], [-7, 7]);
  const lensY = useTransform(y, [-24, 24], [-7, 7]);
  const highlightX = useTransform(x, [-24, 24], [-12, 12]);
  const highlightY = useTransform(y, [-24, 24], [-10, 10]);

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="hcore-stage"
      aria-hidden="true"
      onPointerMove={(event) => {
        if (reduceMotion || !stageRef.current) return;

        const rect = stageRef.current.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;

        pointerX.set(nx * 34);
        pointerY.set(ny * 34);
      }}
      onPointerLeave={resetPointer}
    >
      <div className="hcore-ambient hcore-ambient-a" />
      <div className="hcore-ambient hcore-ambient-b" />

      <div className="hcore-orbit hcore-orbit-outer">
        <span className="hcore-orbit-node hcore-orbit-node-a" />
      </div>
      <div className="hcore-orbit hcore-orbit-inner">
        <span className="hcore-orbit-node hcore-orbit-node-b" />
      </div>

      <motion.div
        className="hcore-object"
        style={
          reduceMotion
            ? undefined
            : {
                x,
                y,
                rotateX,
                rotateY,
              }
        }
      >
        <div className="hcore-rim" />

        <div className="hcore-core">
          <div className="hcore-depth" />
          <div className="hcore-caustic" />
          <div className="hcore-shadow" />

          <motion.div
            className="hcore-highlight"
            style={reduceMotion ? undefined : { x: highlightX, y: highlightY }}
          />

          <motion.div
            className="hcore-lens"
            style={reduceMotion ? undefined : { x: lensX, y: lensY }}
          >
            <span className="hcore-lens-glint" />
            <img
              className="hcore-logo"
              src="/brand/logo-mark.png"
              alt=""
              draggable={false}
            />
          </motion.div>

          <div className="hcore-signal hcore-signal-a">
            <span />
          </div>
          <div className="hcore-signal hcore-signal-b">
            <span />
          </div>
        </div>
      </motion.div>

      <div className="hcore-index hcore-index-a">01</div>
      <div className="hcore-index hcore-index-b">HANTALYZE / SIGNAL</div>

      <style>{`
        .hcore-stage {
          position: relative;
          width: min(100%, 560px);
          aspect-ratio: 1;
          margin-inline: auto;
          display: grid;
          place-items: center;
          isolation: isolate;
          perspective: 1100px;
          user-select: none;
          -webkit-user-select: none;
          touch-action: pan-y;
        }

        .hcore-ambient {
          position: absolute;
          border-radius: 999px;
          filter: blur(38px);
          pointer-events: none;
          z-index: -3;
        }

        .hcore-ambient-a {
          width: 60%;
          height: 60%;
          left: 5%;
          top: 14%;
          background: rgba(21, 94, 239, 0.22);
          animation: hcoreAmbientA 9s ease-in-out infinite alternate;
        }

        .hcore-ambient-b {
          width: 42%;
          height: 42%;
          right: 3%;
          bottom: 13%;
          background: rgba(48, 197, 255, 0.24);
          animation: hcoreAmbientB 11s ease-in-out infinite alternate;
        }

        .hcore-orbit {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
        }

        .hcore-orbit::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          border: 1px solid rgba(21, 94, 239, 0.12);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.55);
        }

        .hcore-orbit-outer {
          width: 86%;
          height: 86%;
          animation: hcoreOrbit 28s linear infinite;
        }

        .hcore-orbit-inner {
          width: 72%;
          height: 72%;
          animation: hcoreOrbitReverse 22s linear infinite;
        }

        .hcore-orbit-outer::after,
        .hcore-orbit-inner::after {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          background: conic-gradient(
            from 20deg,
            transparent 0 12%,
            rgba(21, 94, 239, 0.38) 18%,
            transparent 25% 61%,
            rgba(52, 199, 255, 0.28) 68%,
            transparent 76% 100%
          );
          -webkit-mask: radial-gradient(
            farthest-side,
            transparent calc(100% - 2px),
            #000 calc(100% - 1px)
          );
          mask: radial-gradient(
            farthest-side,
            transparent calc(100% - 2px),
            #000 calc(100% - 1px)
          );
        }

        .hcore-orbit-node {
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: white;
          border: 1px solid rgba(21, 94, 239, 0.22);
          box-shadow:
            0 0 0 5px rgba(21, 94, 239, 0.055),
            0 4px 14px rgba(21, 94, 239, 0.24);
        }

        .hcore-orbit-node-a {
          right: 11%;
          top: 17%;
        }

        .hcore-orbit-node-b {
          left: 10%;
          bottom: 18%;
          width: 7px;
          height: 7px;
        }

        .hcore-object {
          position: relative;
          width: 68%;
          aspect-ratio: 1;
          z-index: 3;
          transform-style: preserve-3d;
          border-radius: 45% 55% 57% 43% / 45% 42% 58% 55%;
          animation: hcoreMorph 10s ease-in-out infinite alternate;
          will-change: transform;
        }

        .hcore-rim {
          position: absolute;
          inset: -2px;
          border-radius: inherit;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.98) 2%,
            rgba(186, 232, 255, 0.78) 23%,
            rgba(50, 171, 255, 0.8) 44%,
            rgba(22, 90, 239, 0.66) 69%,
            rgba(255, 255, 255, 0.9) 100%
          );
          box-shadow:
            0 42px 90px rgba(15, 72, 177, 0.2),
            0 14px 36px rgba(38, 177, 255, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        .hcore-core {
          position: absolute;
          inset: 1px;
          overflow: hidden;
          border-radius: inherit;
          background:
            radial-gradient(circle at 28% 18%, rgba(255,255,255,.98) 0 7%, rgba(255,255,255,.74) 12%, transparent 31%),
            radial-gradient(circle at 74% 72%, rgba(46, 197, 255, .74), transparent 34%),
            radial-gradient(circle at 52% 46%, rgba(78, 158, 255, .32), transparent 48%),
            linear-gradient(145deg, #d9f2ff 0%, #7bbaff 32%, #2a79dd 57%, #123f91 78%, #071c45 100%);
          box-shadow:
            inset 14px 15px 32px rgba(255,255,255,.27),
            inset -22px -24px 38px rgba(3,25,73,.29),
            inset 0 0 0 1px rgba(255,255,255,.28);
        }

        .hcore-depth {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(circle at 20% 75%, rgba(3, 25, 75, .42), transparent 43%),
            linear-gradient(105deg, transparent 25%, rgba(255,255,255,.12) 43%, transparent 58%);
          mix-blend-mode: multiply;
          opacity: .72;
        }

        .hcore-caustic {
          position: absolute;
          width: 90%;
          height: 34%;
          left: -2%;
          top: 3%;
          border-radius: 50%;
          transform: rotate(-18deg);
          background: linear-gradient(
            180deg,
            rgba(255,255,255,.92),
            rgba(255,255,255,.42) 42%,
            rgba(255,255,255,0)
          );
          filter: blur(6px);
          opacity: .86;
          animation: hcoreCaustic 8s ease-in-out infinite alternate;
        }

        .hcore-shadow {
          position: absolute;
          width: 47%;
          height: 47%;
          right: -8%;
          bottom: 2%;
          border-radius: 50%;
          background:
            radial-gradient(circle at 32% 27%, rgba(255,255,255,.72), rgba(43,196,255,.34) 25%, rgba(7,39,91,.44) 68%, rgba(4,23,56,.22));
          box-shadow:
            inset 5px 5px 18px rgba(255,255,255,.34),
            inset -8px -10px 18px rgba(2,23,60,.18),
            0 18px 35px rgba(3,31,86,.16);
          filter: blur(.35px);
          animation: hcoreSatellite 7s ease-in-out infinite alternate;
        }

        .hcore-highlight {
          position: absolute;
          width: 33%;
          height: 14%;
          left: 17%;
          top: 14%;
          border-radius: 50%;
          transform: rotate(-22deg);
          background: rgba(255,255,255,.66);
          filter: blur(10px);
          opacity: .82;
          pointer-events: none;
        }

        .hcore-lens {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 44%;
          aspect-ratio: 1;
          margin-left: -22%;
          margin-top: -22%;
          display: grid;
          place-items: center;
          border-radius: 38% 62% 58% 42% / 45% 44% 56% 55%;
          background:
            linear-gradient(145deg, rgba(255,255,255,.38), rgba(255,255,255,.12) 45%, rgba(178,226,255,.14));
          border: 1px solid rgba(255,255,255,.48);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.74),
            inset 0 -18px 34px rgba(14,80,173,.12),
            0 18px 45px rgba(3,35,89,.16);
          backdrop-filter: blur(9px) saturate(145%);
          -webkit-backdrop-filter: blur(9px) saturate(145%);
          overflow: hidden;
          transform: translateZ(35px);
        }

        .hcore-lens::before {
          content: "";
          position: absolute;
          inset: 7%;
          border-radius: inherit;
          border: 1px solid rgba(255,255,255,.25);
          opacity: .78;
        }

        .hcore-lens-glint {
          position: absolute;
          width: 72%;
          height: 26%;
          left: 10%;
          top: 5%;
          border-radius: 50%;
          background: linear-gradient(180deg, rgba(255,255,255,.72), transparent);
          filter: blur(3px);
          transform: rotate(-18deg);
          opacity: .74;
        }

        .hcore-logo {
          position: relative;
          z-index: 2;
          width: 70%;
          height: 70%;
          object-fit: contain;
          pointer-events: none;
          filter:
            saturate(1.12)
            contrast(1.05)
            brightness(1.08)
            drop-shadow(0 12px 22px rgba(4, 36, 95, .19));
          transform: translateZ(55px);
        }

        .hcore-signal {
          position: absolute;
          z-index: 4;
          display: grid;
          place-items: center;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,.44);
          background: rgba(255,255,255,.16);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.72),
            0 10px 24px rgba(4,38,97,.14);
          backdrop-filter: blur(4px);
        }

        .hcore-signal::before,
        .hcore-signal::after {
          content: "";
          position: absolute;
          border-radius: inherit;
          border: 1px solid rgba(255,255,255,.24);
          animation: hcorePulse 3.2s ease-out infinite;
        }

        .hcore-signal::before { inset: -7px; }
        .hcore-signal::after { inset: -14px; animation-delay: .55s; }

        .hcore-signal span {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 0 14px rgba(255,255,255,.85);
        }

        .hcore-signal-a {
          width: 25px;
          height: 25px;
          right: 15%;
          top: 24%;
        }

        .hcore-signal-b {
          width: 19px;
          height: 19px;
          left: 19%;
          bottom: 22%;
        }

        .hcore-index {
          position: absolute;
          z-index: 6;
          font-family: var(--font-geist-mono, ui-monospace), SFMono-Regular, Menlo, monospace;
          font-size: .58rem;
          letter-spacing: .13em;
          color: rgba(47, 77, 126, .44);
          text-transform: uppercase;
          pointer-events: none;
        }

        .hcore-index-a {
          left: 8%;
          top: 49%;
          transform: rotate(-90deg) translateX(-50%);
          transform-origin: left top;
        }

        .hcore-index-b {
          right: 7%;
          bottom: 19%;
        }

        @keyframes hcoreMorph {
          0% {
            border-radius: 45% 55% 57% 43% / 45% 42% 58% 55%;
          }
          50% {
            border-radius: 52% 48% 43% 57% / 55% 48% 52% 45%;
          }
          100% {
            border-radius: 42% 58% 52% 48% / 48% 57% 43% 52%;
          }
        }

        @keyframes hcoreOrbit {
          to { transform: rotate(360deg); }
        }

        @keyframes hcoreOrbitReverse {
          to { transform: rotate(-360deg); }
        }

        @keyframes hcoreAmbientA {
          from { transform: translate3d(-7px, -4px, 0) scale(.96); opacity: .62; }
          to   { transform: translate3d(15px, 9px, 0) scale(1.06); opacity: .82; }
        }

        @keyframes hcoreAmbientB {
          from { transform: translate3d(8px, 9px, 0) scale(1.02); opacity: .56; }
          to   { transform: translate3d(-12px, -7px, 0) scale(.93); opacity: .8; }
        }

        @keyframes hcoreCaustic {
          from { transform: translate3d(-6px, -2px, 0) rotate(-18deg) scale(.97); opacity: .74; }
          to   { transform: translate3d(10px, 8px, 0) rotate(-14deg) scale(1.05); opacity: .94; }
        }

        @keyframes hcoreSatellite {
          from { transform: translate3d(-4px, 5px, 0) scale(.96); }
          to   { transform: translate3d(8px, -7px, 0) scale(1.04); }
        }

        @keyframes hcorePulse {
          0% { transform: scale(.74); opacity: .62; }
          72%, 100% { transform: scale(1.32); opacity: 0; }
        }

        @media (max-width: 1024px) {
          .hcore-stage { width: min(100%, 430px); }
        }

        @media (max-width: 820px) {
          .hcore-stage { width: min(78vw, 440px); }
          .hcore-index-b { right: 2%; }
        }

        @media (max-width: 560px) {
          .hcore-stage {
            width: min(91vw, 410px);
            margin-left: -.45rem;
          }

          .hcore-object { width: 71%; }
          .hcore-orbit-outer { width: 90%; height: 90%; }
          .hcore-orbit-inner { width: 75%; height: 75%; }
          .hcore-index { display: none; }
          .hcore-signal-a { width: 21px; height: 21px; }
          .hcore-signal-b { width: 17px; height: 17px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hcore-stage *,
          .hcore-stage *::before,
          .hcore-stage *::after {
            animation-duration: .001ms !important;
            animation-iteration-count: 1 !important;
          }

          .hcore-object,
          .hcore-lens,
          .hcore-highlight {
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
