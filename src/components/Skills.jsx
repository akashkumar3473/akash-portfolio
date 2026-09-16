import {
    FaJava,
    FaPython,
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
} from "react-icons/fa";

import {
    SiSpringboot,
    SiMysql,
    SiJavascript,
    SiMongodb,
    SiPostgresql,
    SiC,
    SiCplusplus,
    SiApachemaven,
    SiNextdotjs,
    SiFastapi,
} from "react-icons/si";

import { MdApi } from "react-icons/md";
import { TbBraces } from "react-icons/tb";

function Skills() {
    const skills = [
        {
            icon: <FaJava />,
            name: "Java",
        },
        {
            icon: <FaPython />,
            name: "Python",
        },
        {
            icon: <FaReact />,
            name: "React.js",
        },
        {
            icon: <SiNextdotjs />,
            name: "Next.js",
        },
        {
            icon: <SiMysql />,
            name: "MySQL",
        },
        {
            icon: <SiPostgresql />,
            name: "PostgreSQL",
        },
        {
            icon: <FaHtml5 />,
            name: "HTML",
        },
        {
            icon: <FaCss3Alt />,
            name: "CSS",
        },
        {
            icon: <SiJavascript />,
            name: "JavaScript",
        },
        {
            icon: <FaGitAlt />,
            name: "Git",
        },
        {
            icon: <FaGithub />,
            name: "GitHub",
        },
        {
            icon: <SiFastapi />,
            name: "FastAPI",
        },
    ];

    return (
        <section
            id="skills"
            className="section skills-section"
        >
            <h2>Technical Expertise</h2>

            <div className="skills-grid">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="skill-card"
                    >
                        <div className="skill-icon">
                            {skill.icon}
                        </div>
                        <h3>{skill.name}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;