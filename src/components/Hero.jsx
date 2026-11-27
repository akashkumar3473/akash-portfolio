import { ArrowDown, ArrowUpRight, Code, Laptop } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import profile from "../assets/profile.webp";
import profileSmall from "../assets/profile-small.webp";

const profiles = [
  { name: "GitHub", href: "https://github.com/akashkumar3473", Icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/akash3473/", Icon: FaLinkedinIn },
  { name: "LeetCode", href: "https://leetcode.com/u/akash_kumar_7050/", Icon: Code },
  { name: "Codolio", href: "https://codolio.com/profile/akash7050", Icon: Laptop },
];

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-role">Software developer</p>
        <h1 id="hero-title">Akash Kumar</h1>
        <p className="hero-description">
          I build full-stack web apps and applied AI tools, combining React
          interfaces with Python APIs and machine learning.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="hero-link hero-link-primary">
            View projects <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a
            href="https://drive.google.com/file/d/1z7oItatr6H1k9olKP3D05kNcAsrknKU2/view?usp=drivesdk"
            className="hero-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            View résumé <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <ul className="hero-profiles" aria-label="Profiles">
          {profiles.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon size={19} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-portrait">
        <img
          src={profile}
          srcSet={`${profileSmall} 360w, ${profile} 720w`}
          sizes="(max-width: 670px) 188px, (max-width: 860px) 240px, (max-width: 1130px) 30vw, 334px"
          alt="Portrait of Akash Kumar"
          width={720}
          height={964}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}

export default Hero;
