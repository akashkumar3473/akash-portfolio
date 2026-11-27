import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Multi-Agent AI Workspace",
    image: "/images/multi-agent.webp",
    description:
      "A development workspace that coordinates specialized AI agents to plan, build, test, and document an application.",
    details:
      "Separate agents handle requirements analysis, architecture, code generation, testing, and documentation. A FastAPI backend coordinates the workflow and stores project data in PostgreSQL.",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    github: "https://github.com/akashkumar3473/Multi-agent-workspace1",
  },
  {
    title: "Crop Recommendation System",
    image: "/images/crop.webp",
    description:
      "A machine learning app that recommends crops based on soil nutrients and environmental conditions.",
    details:
      "The web app turns inputs such as soil nutrients, pH, temperature, and rainfall into ranked crop suggestions.",
    tech: ["React", "Python", "MySQL", "Machine learning"],
    live: "https://ai-base-crop-recommendation-system-swart.vercel.app/",
    github: "https://github.com/akashkumar3473/AI-Base-Crop-Recommendation-System",
  },
  {
    title: "AI-Powered Fashion Styling Advisor",
    image: "/images/style.webp",
    description:
      "A styling app that uses photo analysis and generative AI to suggest outfits and color palettes.",
    details:
      "The app combines skin tone analysis from an uploaded photo with Groq-powered recommendations for outfits, colors, and shopping options.",
    tech: ["JavaScript", "Bootstrap", "Groq", "Llama 3.3"],
    live: "https://style-sense-generative-ai-powered-fashion-recommenda-h7nm5xsei.vercel.app/",
    github: "https://github.com/akashkumar3473/Generative-AI-Powered-Fashion-Recommendation-System",
  },
  {
    title: "Portfolio V2",
    image: "/images/pp.webp",
    description:
      "A personal site that brings together my software projects, skills, and certifications.",
    details:
      "Built with React and Vite, this portfolio includes responsive project and certificate previews and an EmailJS contact form.",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/akashkumar3473/akash-portfolio",
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  function openProject(project, event) {
    triggerRef.current = event.currentTarget;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
    triggerRef.current?.focus();
  }

  return (
    <section id="projects" className="section projects-section">
      <h2>Selected work</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image">
              <img src={project.image} alt="" loading="lazy" decoding="async" />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="project-buttons">
                <button
                  type="button"
                  className="view-btn primary"
                  aria-label={`View details for ${project.title}`}
                  aria-haspopup="dialog"
                  onClick={(event) => openProject(project, event)}
                >
                  View details
                </button>
                {project.github && (
                  <a
                    href={project.github}
                    className="view-btn secondary"
                    aria-label={`${project.title} on GitHub`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby="project-dialog-title"
        onClose={closeProject}
      >
        {selectedProject && (
          <div className="modal-content">
            <button
              type="button"
              className="close-btn"
              aria-label="Close project details"
              onClick={() => dialogRef.current.close()}
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="modal-image">
              <img src={selectedProject.image} alt={`Screenshot of ${selectedProject.title}`} />
            </div>

            <div className="modal-details">
              <h3 id="project-dialog-title">{selectedProject.title}</h3>
              <p>{selectedProject.details}</p>
              <div className="project-tech">
                {selectedProject.tech.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className="project-buttons">
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    className="view-btn primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    className="view-btn secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default Projects;
