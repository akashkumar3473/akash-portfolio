import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Palette, Sun, X } from "lucide-react";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const themes = [
  { id: "light", label: "Light theme", Icon: Sun },
  { id: "dark", label: "Dark theme", Icon: Moon },
  { id: "blue", label: "Blue theme", Icon: Palette },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [scrolled, setScrolled] = useState(() => window.scrollY > 16);
  const menuButton = useRef(null);
  const navigation = useRef(null);

  useEffect(() => {
    const themeClass = `${theme}-theme`;
    document.body.classList.add(themeClass);

    return () => document.body.classList.remove(themeClass);
  }, [theme]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 16);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      navigation.current?.querySelector("a")?.focus();
    }
  }, [menuOpen]);

  function handleMenuKey(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="navbar" data-scrolled={scrolled} onKeyDown={handleMenuKey}>
      <a className="logo" href="#home" onClick={() => setMenuOpen(false)}>
        Akash<span>.</span>
      </a>

      <nav
        ref={navigation}
        id="portfolio-navigation"
        className={menuOpen ? "nav-links open" : "nav-links"}
        aria-label="Main navigation"
      >
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <div className="theme-options" role="group" aria-label="Color theme">
          {themes.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className="icon-btn"
              aria-label={label}
              aria-pressed={theme === id}
              title={label}
              onClick={() => setTheme(id)}
            >
              <Icon size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          ref={menuButton}
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
