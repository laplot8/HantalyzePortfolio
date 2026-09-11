import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { servicesData } from "@/content/services";
export function Intro({label,title,description}:{label:string;title:string;description?:string}) {
  return <section className="page-intro wrap"><Link href="/" className="eyebrow breadcrumb">Hantalyze <span>/</span> {label}</Link><h1>{title}</h1>{description && <p>{description}</p>}</section>;
}
export function Closing({service}:{service?:string}) {
  return <section className="closing wrap"><span className="eyebrow">The next chapter starts with a conversation</span><div><h2>Something in mind?<br /><span className="serif">Let’s make it real.</span></h2><Link className="round-link" href={service ? `/contact?service=${service}` : "/contact"} aria-label="Start a project"><ArrowUpRight /></Link></div><p>A new product, a better platform, or a problem worth solving.</p></section>;
}
export function ServiceList() {
  return (
    <div className="service-list">
      {servicesData.map((s, i) => (
        <Link className="service-row group" href={`/services/${s.slug}`} key={s.slug}>
          <span className="eyebrow">0{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.shortDescription}</p>
          <ArrowUpRight className="service-row-arrow" size={20} />
        </Link>
      ))}
    </div>
  );
}
export const stages = [
  ["Discover", "Ask better questions.", "We unpack your goals, your users and the friction holding you back. Together, we define what success should look like.", "A focused brief, clear priorities and an agreed scope."],
  ["Design", "Make the complex feel simple.", "We map the journeys, explore the visual direction and prototype the important interactions before committing to code.", "User flows, interface designs and an interactive prototype."],
  ["Build", "Craft it. Test it. Refine it.", "We develop in reviewable milestones, with regular demonstrations and testing across the devices your customers use.", "Working software, documented decisions and tested integrations."],
  ["Evolve", "A strong start. Room to grow.", "We prepare the release, hand over the knowledge and agree on what comes next. Your product should be yours to build on.", "Launch preparation, documentation and an agreed support plan."],
];
export function ProcessList({full=false}:{full?:boolean}) { return <div className="process-list">{stages.map((s,i)=><div className="process-row" key={s[0]}><span className="eyebrow">0{i+1} / {s[0]}</span><div><h3>{s[1]}</h3><p>{s[2]}</p>{full && <p className="deliverable"><ArrowRight size={16}/>{s[3]}</p>}</div></div>)}</div>; }
export function ProjectArt({index=0}:{index?:number}) {
  return <div className={`project-art project-art-${index}`} aria-hidden="true">{index===1 ? <div className="phone-art"><div className="phone-notch"/><span className="mini-label">FIELDNOTES / CONCEPT</span><h4>Out in the field.<br/>Always in sync.</h4><div className="map-art"><i/><b/><span/></div><div className="phone-task"><span>Site inspection</span><strong>Ready when you are ↗</strong></div></div> : index===2 ? <div className="flow-art"><span className="mini-label">APPLIED INTELLIGENCE</span><div className="flow-orb">h.</div><div className="flow-line"/><div className="flow-options"><span>Knowledge</span><span>Context</span><span>Action</span></div><p>A clearer path from question to answer.</p></div> : <div className="dashboard-art"><aside><b>h. / operations</b><span>◉ Overview</span><span>▦ Inventory</span><span>↗ Dispatch</span><span>◎ People</span><small>WORKSPACE / CONCEPT</small></aside><div className="dashboard-main"><span className="mini-label">YOUR BUSINESS, CONNECTED</span><h4>A little more clarity.<br/>A lot less busywork.</h4><div className="chart-art">{[35,52,44,72,58,80,70,95,84,100,91,112].map((h,i)=><i style={{height:h}} key={i}/>)}</div><div className="dashboard-line"><span>Inventory →</span><span>Orders →</span><span>Insights ↗</span></div></div></div>}</div>;
}

