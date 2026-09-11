import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
export function Hero() {
  return <section className="studio-hero wrap">
    <div className="hero-topline"><span className="eyebrow"><i /> Independent software & digital studio</span><span className="eyebrow hero-location">Based in Pakistan. Building beyond borders.</span></div>
    <div className="hero-composition">
      <h1>Good ideas.<br />Extraordinary<br /><span className="serif">digital realities.</span></h1>
      <div className="fluid-art" aria-hidden="true"><div className="fluid-orbit orbit-one" /><div className="fluid-orbit orbit-two" /><div className="fluid-orbit orbit-three" /><span className="art-coordinate">H / FORM 001</span><span className="art-caption">Clarity in every layer.</span></div>
    </div>
    <div className="hero-bottom"><a href="#explore" className="scroll-cue" aria-label="Explore our approach"><ArrowDown size={20} /></a><p>We turn complex challenges into thoughtful websites, software and digital experiences. Beautiful to use. Built to move your business forward.</p><Link href="/contact" className="studio-button">Start a project <ArrowUpRight size={19} /></Link></div>
    <div className="hero-disciplines"><span>Strategy meets craft. Design meets engineering.</span><span>Web · Mobile · Software · AI</span></div>
  </section>;
}

