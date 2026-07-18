"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`navbar glass ${scrolled ? "navbar-scrolled" : ""}`}
        style={{
          transform: "translate3d(-50%, 0, 0)",
        }}
      >
        <div className="nav-logo">
          <Link href="/" className="gradient-text">
            Ajay Dangi
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/#experience" className="nav-link">
            Experience
          </Link>
          <Link href="/#skills" className="nav-link">
            Skills
          </Link>
          <Link href="/#projects" className="nav-link">
            Projects
          </Link>
          <Link href="/#contact" className="nav-link">
            Contact
          </Link>
          <a
            href="/ajay_dangi.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            style={{
              padding: "0.4rem 0.9rem",
              borderRadius: "8px",
              fontSize: "0.85rem",
              border: "1px solid rgba(0, 255, 136, 0.2)",
              background: "rgba(0, 255, 136, 0.05)",
              color: "var(--accent-color)",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
            }}
          >
            📄 Resume
          </a>
        </div>
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            style={
              menuOpen ? { transform: "rotate(45deg) translate(5px, 5px)" } : {}
            }
          />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span
            style={
              menuOpen
                ? { transform: "rotate(-45deg) translate(5px, -5px)" }
                : {}
            }
          />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      >
        <div className="mobile-nav" onClick={(e) => e.stopPropagation()}>
          <Link href="/" className="nav-link" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/#experience" className="nav-link" onClick={closeMenu}>
            Experience
          </Link>
          <Link href="/#skills" className="nav-link" onClick={closeMenu}>
            Skills
          </Link>
          <Link href="/#projects" className="nav-link" onClick={closeMenu}>
            Projects
          </Link>
          <Link href="/#contact" className="nav-link" onClick={closeMenu}>
            Contact
          </Link>
          <a
            href="/ajay_dangi.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            onClick={closeMenu}
            style={{
              color: "#28ffce",
              fontWeight: "600",
              marginTop: "0.5rem",
            }}
          >
            📄 Download Resume
          </a>
        </div>
      </div>
    </>
  );
}
