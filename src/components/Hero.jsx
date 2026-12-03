import { Code, Laptop } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HeroBlock } from "./chai-ui/HeroBlock";
import profile from "../assets/profile.webp";
import profileSmall from "../assets/profile-small.webp";

const profiles = [
  { name: "GitHub", href: "https://github.com/akashkumar3473", Icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/akash3473/", Icon: FaLinkedinIn },
  { name: "LeetCode", href: "https://leetcode.com/u/akash_kumar_7050/", Icon: Code },
  { name: "Codolio", href: "https://codolio.com/profile/akash7050", Icon: Laptop },
];

const primary = { label: "View projects", href: "#projects" };
const secondary = {
  label: "View résumé",
  href: "https://drive.google.com/file/d/1z7oItatr6H1k9olKP3D05kNcAsrknKU2/view?usp=drivesdk",
  external: true,
};

function Hero() {
  return (
    <HeroBlock
      id="home"
      badge="Software developer"
      title="Akash Kumar"
      primary={primary}
      secondary={secondary}
      media={
        <img
          src={profile}
          srcSet={`${profileSmall} 360w, ${profile} 720w`}
          sizes="(max-width: 738px) 224px, (max-width: 1050px) 29vw, 328px"
          alt="Portrait of Akash Kumar"
          width={720}
          height={964}
          fetchPriority="high"
        />
      }
      profiles={
        <ul className="chai-hero-profiles" aria-label="Profiles">
          {profiles.map(({ name, href, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      }
    >
      I build full-stack web apps and <span className="highlight" data-slot="highlight">applied AI tools</span>,
      combining React interfaces with Python APIs and machine learning.
    </HeroBlock>
  );
}

export default Hero;
