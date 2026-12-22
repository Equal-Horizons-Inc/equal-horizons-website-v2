import Hero from "./Hero";
import Footer from "./Footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/ssr";

import { projects } from "./projects/data";
import ContactBanner from "./ContactBanner";

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="intro section shell" id="about">
        <div className="intro-grid">
          <h2>Software is a shared landscape.</h2>
          <div>
            <p className="lead">
              The best ideas travel further when everyone has a path in.
            </p>
            <p>
              We invest in the people, projects, and practices that make open
              source sustainable. That means writing excellent code, sharing
              what we learn, and leaving every place better than we found it.
            </p>
            <Link className="arrow-link" href="/about">
              Meet Equal Horizons{" "}
              <ArrowRight aria-hidden="true" weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="shell">
          <div className="section-heading">
            <div>
              <h2>
                Build in the open.
                <br />
                <span>Leave a trail.</span>
              </h2>
            </div>
            <p>
              Our work is practical, generous, and made to be picked up by
              anyone.
            </p>
            <Link className="arrow-link" href="/projects">
              See our projects <ArrowRight aria-hidden="true" weight="bold" />
            </Link>
          </div>
          <div className="project-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;
              return (
                <article
                  className={`project-card ${project.tone}`}
                  key={project.number}
                >
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-mark" aria-hidden="true">
                      <ProjectIcon weight="bold" />
                    </span>
                  </div>
                  <span className="project-label">Open invitation</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Learn more about ${project.title}`}
                  >
                    Learn more <ArrowRight aria-hidden="true" weight="bold" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="impact section shell">
        <div className="impact-copy">
          <h2>
            Small acts of care
            <br />
            <em>compound.</em>
          </h2>
          <p>
            Open source is built by people. We help more people find their
            footing, find each other, and keep going.
          </p>
        </div>
        <div className="stats">
          <div className="stat">
            <strong>100%</strong>
            <span>open by default</span>
          </div>
          <div className="stat">
            <strong>∞</strong>
            <span>ways to contribute</span>
          </div>
          <div className="stat">
            <strong>1</strong>
            <span>shared horizon</span>
          </div>
        </div>
      </section>

      <section className="support section" id="support">
        <div className="support-sponsors">
          <div className="shell support-sponsors__inner">
            <div className="support-copy">
              <h2>Our sponsors</h2>
            </div>
            <ul className="sponsor-list" aria-label="Equal Horizons sponsors">
              <li className="sponsor-card">
                <Image
                  src="/Media/sponsors/om-mark.png"
                  alt=""
                  width={48}
                  height={48}
                />
                <span>OM Innovations</span>
              </li>
              <li className="sponsor-card">
                <Image
                  src="/Media/sponsors/rad-mark.png"
                  alt=""
                  width={48}
                  height={48}
                />
                <span>RAD Innovations</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="shell donation-panel">
          <div className="donation-panel__copy">
            <h3>Support Equal Horizons</h3>
            <p>Help support our open source work and free learning resources.</p>
          </div>
          <details className="donation-details">
            <summary>Open donation form <ArrowRight aria-hidden="true" weight="bold" /></summary>
            <iframe
              src="https://hcb.hackclub.com/donations/start/equal-horizons"
              title="Donate to Equal Horizons"
              className="donation-frame"
              name="donateFrame"
              scrolling="yes"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              allowFullScreen
              loading="lazy"
            />
          </details>
        </div>
      </section>

      <ContactBanner />

      <Footer />
    </main>
  );
}
