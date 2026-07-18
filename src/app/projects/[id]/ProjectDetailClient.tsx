"use client";

import { Project, projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FadeInUp,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionWrappers";

export default function ProjectDetailClient({ project }: { project: Project }) {
  return (
    <div className="container" style={{ paddingBottom: "4rem" }}>
      {/* Back link */}
      <FadeIn>
        <div style={{ marginBottom: "2rem" }}>
          <Link href="/#projects" className="back-link">
            ← Back to Projects
          </Link>
        </div>
      </FadeIn>

      {/* Hero area */}
      <FadeInUp>
        <div
          className="glass"
          style={{
            padding: "clamp(1.5rem, 4vw, 3rem)",
            borderRadius: "24px",
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            <div>
              <div
                style={{
                  color: "var(--accent-color)",
                  fontWeight: "600",
                  marginBottom: "0.5rem",
                  fontFamily: "Outfit, sans-serif",
                  fontSize: "1.4rem",
                }}
              >
                {project.role}
              </div>
              <h1
                className="project-detail-title"
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3rem)",
                  marginBottom: "0.5rem",
                  lineHeight: "1.15",
                }}
              >
                <span style={{ marginRight: "0.75rem" }}>{project.icon}</span>
                {project.title}
              </h1>
            </div>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              {project.link && (
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{
                    padding: "0.6rem 1.2rem",
                    fontSize: "0.9rem",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  &#x1F517; Visit Website
                </motion.a>
              )}
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{
                    padding: "0.6rem 1.2rem",
                    fontSize: "0.9rem",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  GitHub Repo
                </motion.a>
              )}
            </div>
          </div>

          {/* Preview banner */}
          {project.image ? (
            <motion.div
              className="project-detail-image-wrap"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            </motion.div>
          ) : (
            <div
              className="project-preview"
              style={{
                height: "300px",
                marginBottom: "3rem",
                borderRadius: "var(--radius)",
              }}
            >
              <span className="project-icon" style={{ fontSize: "6rem" }}>
                {project.icon}
              </span>
            </div>
          )}

          {/* Content grid */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "3rem" }}>
            {/* Description */}
            <FadeInUp style={{ flex: "2 1 400px" }} delay={0.1}>
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "1.25rem",
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                Project Overview
              </h3>
              <p
                style={{
                  fontSize: "1.09rem",
                  lineHeight: "1.87",
                }}
              >
                {project.fullDescription}
              </p>
            </FadeInUp>

            {/* Sidebar */}
            <div
              style={{
                flex: "1 1 280px",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              {/* Technologies */}
              <FadeInUp delay={0.2}>
                <div className="glass" style={{ padding: "1.5rem 2rem" }}>
                  <h4
                    style={{
                      fontSize: "1.1rem",
                      marginBottom: "1rem",
                      color: "var(--accent-color)",
                    }}
                  >
                    Technologies Used
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.6rem",
                    }}
                  >
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeInUp>

              {/* Highlights */}
              <FadeInUp delay={0.3}>
                <div className="glass" style={{ padding: "1.5rem 2rem" }}>
                  <h4
                    style={{
                      fontSize: "1.1rem",
                      marginBottom: "1rem",
                      color: "var(--accent-color)",
                    }}
                  >
                    Key Highlights
                  </h4>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.6rem",
                    }}
                  >
                    {project.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.6rem",
                          fontSize: "0.9rem",
                          lineHeight: "1.5",
                        }}
                      >
                        <span
                          style={{
                            marginTop: "6px",
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "var(--accent-color)",
                            flexShrink: 0,
                          }}
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </FadeInUp>

      {/* Other projects */}
      <div style={{ marginTop: "4rem" }}>
        <FadeInUp>
          <h3
            style={{
              fontSize: "1.5rem",
              marginBottom: "1.5rem",
              textAlign: "center",
              fontFamily: "Outfit, sans-serif",
            }}
          >
            Other <span className="gradient-text">Projects</span>
          </h3>
        </FadeInUp>
        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects
            .filter((p) => p.id !== project.id)
            .slice(0, 4)
            .map((p) => (
              <StaggerItem key={p.id}>
                <Link href={`/projects/${p.id}`} style={{ display: "block" }}>
                  <motion.div
                    className="glass project-card"
                    style={{ padding: "1.25rem" }}
                    whileHover={{
                      y: -4,
                      boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                    }}
                  >
                    {p.image ? (
                      <div
                        className="project-card-image-wrap"
                        style={{ marginBottom: "1rem" }}
                      >
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="300px"
                        />
                      </div>
                    ) : (
                      <div
                        className="project-preview"
                        style={{
                          height: "140px",
                          marginBottom: "1rem",
                        }}
                      >
                        <span
                          className="project-icon"
                          style={{ fontSize: "2.5rem" }}
                        >
                          {p.icon}
                        </span>
                      </div>
                    )}
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--accent-color)",
                        marginBottom: "0.3rem",
                        fontWeight: "600",
                      }}
                    >
                    </div>
                    <h4 style={{ fontSize: "1.05rem", fontWeight: "700" }}>
                      {p.title}
                    </h4>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
