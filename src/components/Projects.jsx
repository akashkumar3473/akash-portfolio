import { useState } from "react";

function Projects() {

    const [selectedProject, setSelectedProject] =
        useState(null);

    const projects = [

        {
            title: "Crop Recommendation System",

            image: "/images/crop.png",

            description:
                "This project is a Machine Learning based web application that recommends the most suitable crop based on soil nutrients and environmental conditions.",

            tech: [
                "React.js",
                "MYSQL",
                "Python",
                "Machine Learning"
            ],

            live: "https://ai-base-crop-recommendation-system-swart.vercel.app/",

            github: "https://github.com/akashkumar3473/AI-Base-Crop-Recommendation-System.git",
        },
        {
            title: "Multi-Agent AI WorkSpace",

            image: "/images/multi-agent.png",

            description:
                "An AI-powered development workspace where multiple specialized AI agents collaborate to analyze requirements, design architecture, generate code, test applications, and create documentation automatically.",

            tech: [
                "Python",
                "PostgreSQL",
                "FastAPI",
                "React",
                "TypeScript",
                "JWT Authentication",
            ],

            live: "#",

            github: "https://github.com/akashkumar3473/Multi-agent-workspace1.git",
        },

        {
            title: "AI-Powered Fashion Styling Advisor",

            image: "/images/style.png",

            description:
                "StyleAI is a professional web application that leverages Groq's LLaMA 3.3 70B AI model to provide comprehensive personal styling recommendations.",

            tech: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "Bootstrap",
                "Groq LLaMA 3.3 70B"
            ],

            live: "https://style-sense-generative-ai-powered-fashion-recommenda-h7nm5xsei.vercel.app/",

            github: "https://github.com/akashkumar3473/Generative-AI-Powered-Fashion-Recommendation-System.git",
        },

        {
            title: "Portfolio V2",

            image: "/images/pp.png",

            description:
                "A modern and responsive personal portfolio website showcasing projects, technical skills, and achievements. Built with a clean UI, smooth animations, and optimized performance for an engaging user experience.",

            tech: [
                "React",
                "JavaScript",
                "CSS3",
                "React Router",
            ],

            live: "",

            github: "",
        },
    ];

    return (

        <section
            id="projects"
            className="section projects-section"
        >

            <h2>Projects</h2>

            <div className="project-grid">

                {projects.map((project, index) => (

                    <div
                        className="project-card"
                        key={index}
                        onClick={() =>
                            setSelectedProject(project)
                        }
                    >

                        <div className="project-image">

                            <img
                                src={project.image}
                                alt={project.title}
                            />

                        </div>

                        <div className="project-content">

                            <h3>{project.title}</h3>

                            <p>
                                {project.description}
                            </p>

                            <div className="project-tech">

                                {project.tech.map(
                                    (item, i) => (

                                        <span key={i}>
                                            {item}
                                        </span>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* MODAL */}
            {selectedProject && (
                <div className="project-modal">
                    <div className="modal-content">
                        {/* CLOSE */}
                        <button
                            className="close-btn"
                            onClick={() =>
                                setSelectedProject(null)
                            }
                        >
                            ✕
                        </button>
                        {/* LEFT */}
                        <div className="modal-image">
                            <img
                                src={selectedProject.image}
                                alt=""
                            />
                        </div>
                        {/* RIGHT */}
                        <div className="modal-details">
                            <h3>
                                {selectedProject.title}
                            </h3>
                            <h4>
                                TECHNOLOGIES USED
                            </h4>
                            <div className="project-tech">
                                {selectedProject.tech.map(
                                    (item, i) => (
                                        <span key={i}>
                                            {item}
                                        </span>
                                    )
                                )}
                            </div>
                            <h4>
                                PROJECT OVERVIEW
                            </h4>
                            <p>
                                {
                                    selectedProject.description
                                }
                            </p>
                            <div className="project-buttons">

                                <a
                                    href={
                                        selectedProject.live
                                    }
                                    className="view-btn primary"
                                >
                                    Live
                                </a>

                                <a
                                    href={
                                        selectedProject.github
                                    }
                                    className="view-btn secondary"
                                >
                                    Github
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
export default Projects;