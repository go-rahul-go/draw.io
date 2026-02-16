import Navbar from "components/Navbar";
import type { Route } from "./+types/home";
import { ArrowRight, Layers } from "lucide-react";
import Button from "components/ui/Button";


export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <div className="announce">
          <div className="dot">
            <div className="pulse"></div>
          </div>

          <p>introducing draw.io</p>
        </div>

        <h1 className="capitalize">Create beautiful layout with just speed of thought</h1>
        <p className="subtitle">Draw.io is an AI design environment that helps you to visualize, render and ships architectural design faster.</p>

        <div className="actions">
          <a className="cta" href="#upload">
            Start building <ArrowRight className="icon" />
          </a>
          <Button variant="outline" size="lg">watch demo</Button>
        </div>

        <div id="upload" className="upload-shell">
          <div className="grid-overlay" />
          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon" />
              </div>

              <h3 className="capitalize">upload your floor plan</h3>
              <p>Supports PNG , JPEG formats upto 10MB</p>
              
            </div>

          </div>
        </div>
      </section>

      <section className="projects">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <h2>Projects</h2>
              <p>Your lastest work</p>
            </div>
          </div>


          <div className="projects-grid">
            <div className="project-card group">
              <div className="preview">
                <img src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png" alt="no img" />

                <div className="badge">
                  <span>community</span>
                </div>
              </div>

              <div className="card-body">

              </div>

            </div>
          </div>
        </div>
      </section>
    </div>

  );
}
