import { ArrowUpRight } from "lucide-react";
import { NavLink } from "@/components/ui/nav-link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-glow"/>
      <div className="site-wrap">
        <div className="not-found-content">
          <div className="section-index light">404 / Off route</div>
          <div className="four-oh-four">404</div>
          <h1>This page slipped<br/>out of the system.</h1>
          <p>The route may have moved during the Hantalyze rebuild.</p>
          <NavLink href="/" className="primary-button light-button">
            Back to Hantalyze <ArrowUpRight />
          </NavLink>
        </div>
      </div>
    </section>
  );
}
