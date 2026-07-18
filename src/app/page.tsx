"use client";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import ParticleBackground from "@/components/ParticleBackground";
import {
  FadeInUp,
  FadeIn,
  SlideInLeft,
  ScaleIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionWrappers";
import { motion } from "framer-motion";
import {
  SiNodedotjs,
  SiJavascript,
  SiExpress,
  SiPostman,
  SiGraphql,
  SiKubernetes,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiSequelize,
  SiServerless,
  SiFirebase,
  SiJsonwebtokens,
  SiAuth0,
  SiGoogleauthenticator,
  SiKeycloak,
  SiStripe,
  SiRazorpay,
  SiMailchimp,
  SiGooglemaps,
  SiResend,
  SiReact,
  SiHtml5,
  SiCss,
  SiNextdotjs,
  SiN8N,
  SiBootstrap,
  SiWindsurf,
  SiGithubcopilot,
  SiZapier,
  SiRetool,
  SiAppsmith,
} from "react-icons/si";

export default function Home() {
  return (
    <div className="container">
      <ParticleBackground />

      {/* ===== HERO ===== */}
      <section className="hero-section">
        <FadeInUp className="hero-content">
          {/* <p className="section-label" style={{ marginBottom: "0.5rem" }}>
            &#x1F44B; Hi there, I am
          </p> */}
          <h1 className="hero-title">
            Ajay Dangi <br />
            <span className="gradient-text">Node.js Developer</span>
          </h1>
          <p
            style={{
              // color: "var(--text-secondary)",
              fontSize: "1.08rem",
              lineHeight: "1.65",
              marginBottom: "1.5rem",
              maxWidth: "540px",
            }}
          >
            4+ years crafting{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              scalable backend architectures
            </strong>{" "}
            and high-performance APIs. Currently engineering robust solutions at{" "}
            <strong style={{ color: "var(--accent-color)" }}>
              Ideal IT Techno Pvt Ltd
            </strong>
            .
          </p>

          {/* Core Technical Stack badges */}
          <div style={{ marginBottom: "2rem" }}>
            <p
              style={{
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: "var(--accent-color)",
                marginBottom: "0.75rem",
                fontWeight: "600",
              }}
            >
              Core Technical Stack
            </p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {[
                "Node.js",
                "Express.js",
                "REST APIs",
                "MySQL",
                "MongoDB",
                "Postgresql",
                "Redis",
                "AWS (Lambda, S3)",
              ].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: "0.85rem",
                    padding: "0.35rem 0.75rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    // color: "var(--text-secondary)",
                    fontWeight: "500",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-buttons">
            <Link href="#projects" className="btn btn-primary">
              &#x1F680; View Projects
            </Link>
            <a
              href="/ajay_dangi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <img src="/download.png" alt="Resume" className="resume-icon" />
              Download Resume
            </a>
            <Link href="#contact" className="btn btn-secondary">
              <img src="/gmail.png" alt="Gmail" className="resume-icon" />
              Contact Me
            </Link>
          </div>
        </FadeInUp>

        <FadeIn delay={0.3} className="hero-avatar-wrap">
          {/* 5 concentric waving layers */}
          <div className="avatar-wave-container">
            <div className="avatar-wave wave-1" />
            <div className="avatar-wave wave-2" />
            <div className="avatar-wave wave-3" />
            <div className="avatar-wave wave-4" />
            <div className="avatar-wave wave-5" />
          </div>
          <div
            style={{
              position: "absolute",
              width: "110%",
              height: "110%",
              background:
                "radial-gradient(circle, rgba(0,255,136,0.12) 0%, transparent 70%)",
              borderRadius: "50%",
              zIndex: -1,
            }}
          />
          <motion.div
            className="hero-avatar-inner"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Image
              src="/avatar.png"
              alt="Ajay Dangi - Node.js Developer"
              width={380}
              height={380}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                display: "block",
              }}
              priority
            />
          </motion.div>
        </FadeIn>
      </section>

      {/* ===== STATS ===== */}
      <ScaleIn>
        <section style={{ padding: "2rem 0 4rem" }}>
          <div className="glass stat-grid" style={{ padding: "0.5rem" }}>
            {[
              { number: "4+", label: "Years Experience" },
              { number: "10", label: "Projects Delivered" },
              { number: "10K+", label: "API RPM Handled" },
              { number: "99.9%", label: "Uptime Record" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="stat-item"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="stat-number gradient-text">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </ScaleIn>

      {/* ===== EXPERIENCE ===== */}
      <section id="experience" style={{ padding: "5rem 0" }}>
        <FadeInUp>
          <div className="section-header">
            <p className="section-label">Career</p>
            <h2 className="section-title">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </div>
        </FadeInUp>

        <div
          className="timeline"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "2rem", // Space between experience cards
          }}
        >
          {[
            {
              title: "Senior Node.js Developer",
              company: "Ideal IT Techno Pvt Ltd",
              period: "May 2022 – Present",
              description:
                "Leading backend development for enterprise products. Architecting microservices, mentoring juniors, and driving DevOps best practices across the team. Delivered 10+ production-grade projects including streaming platforms, fintech dashboards, and AI-powered applications.",
              current: true,
            },
            {
              title: "Web Developer Trainee",
              company: "Thoughtwin IT Solution Pvt. Ltd.",
              period: "Dec 2021 – Apr 2022",
              description:
                "Learned production-grade backend development. Built REST APIs, worked with Node.js and Express.js, gained hands-on experience with MySQL and MongoDB databases, and contributed to client projects.",
              current: false,
            },
          ].map((exp, idx) => (
            <SlideInLeft key={idx} delay={idx * 0.15}>
              <div className={`timeline-item ${exp.current ? "current" : ""}`}>
                <div className="timeline-dot" />

                <motion.div
                  className="glass"
                  style={{ padding: "1.5rem 2rem" }}
                  whileHover={{
                    borderColor: "rgba(0,255,136,0.2)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: "700",
                        margin: 0,
                      }}
                    >
                      {exp.title}
                    </h4>

                    {exp.current && (
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          fontSize: "0.7rem",
                          padding: "0.3rem 0.7rem",
                          background: "rgba(0,255,136,0.1)",
                          color: "var(--accent-color)",
                          border: "1px solid rgba(0,255,136,0.2)",
                          borderRadius: "6px",
                          fontWeight: "600",
                          letterSpacing: "0.5px",
                        }}
                      >
                        <span
                          style={{
                            width: "8px",
                            height: "8px",
                            background: "#00ff88",
                            borderRadius: "50%",
                            animation: "blink 1s infinite",
                          }}
                        />
                        PRESENT
                      </span>
                    )}
                  </div>

                  <p
                    style={{
                      color: "var(--accent-color)",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {exp.company} {exp.period}
                  </p>

                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.95rem",
                      lineHeight: "1.7",
                      margin: 0,
                    }}
                  >
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            </SlideInLeft>
          ))}
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" style={{ padding: "5rem 0" }}>
        <FadeInUp>
          <div className="section-header">
            <p className="section-label">Expertise</p>
            <h2 className="section-title">
              Technical <span className="gradient-text">Arsenal</span>
            </h2>
            <p className="section-subtitle">
              Technologies I work with daily to build production-grade systems.
            </p>
          </div>
        </FadeInUp>
        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {[
            {
              icon: "⚛️",
              title: "Frontend Development",
              skills: [
                { name: "Html", icon: <SiHtml5 color="#e74900ff" /> },
                { name: "Css", icon: <SiCss color="#0e3fe0ff" /> },
                { name: "Bootstrap", icon: <SiBootstrap color="#06B6D4" /> },
                { name: "React.js", icon: <SiReact color="#61DAFB" /> },
                { name: "Next.js", icon: <SiNextdotjs color="#FFFFFF" /> },
              ],
            },
            {
              icon: "⚙️",
              title: "Backend Development",
              skills: [
                {
                  name: "JavaScript",
                  icon: <SiJavascript color="#e4d500ff" />,
                },
                { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
                { name: "Express.js", icon: <SiExpress color="#FFFFFF" /> },
                { name: "REST APIs", icon: <SiPostman color="#FF6C37" /> },
                {
                  name: "Microservices",
                  icon: <SiKubernetes color="#326CE5" />,
                },
              ],
            },
            {
              icon: "🗃️",
              title: "Database & Cache",
              skills: [
                { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
                { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
                { name: "Redis", icon: <SiRedis color="#DC382D" /> },
                { name: "GraphQL", icon: <SiGraphql color="#E10098" /> },
                { name: "Mongoose", icon: <SiMongodb color="#47A248" /> },
              ],
            },
            {
              icon: "☁️",
              title: "Cloud & DevOps",
              skills: [
                {
                  name: "AWS Lambda",
                  icon: (
                    <img
                      src="/tech/aws-lambda.svg"
                      alt="AWS Lambda"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                {
                  name: "S3",
                  icon: (
                    <img
                      src="/tech/aws-s3.svg"
                      alt="S3"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                {
                  name: "API Gateway",
                  icon: (
                    <img
                      src="/tech/aws-api-gateway.svg"
                      alt="API Gateway"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                {
                  name: "RDS",
                  icon: (
                    <img
                      src="/tech/aws-rds.svg"
                      alt="RDS"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                { name: "Serverless", icon: <SiServerless color="#FD5750" /> },
              ],
            },
            {
              icon: "🔐",
              title: "Auth & Security",
              skills: [
                { name: "Firebase Auth", icon: <SiFirebase color="#FFCA28" /> },
                { name: "JWT", icon: <SiJsonwebtokens color="#D63AFF" /> },
                { name: "OAuth2", icon: <SiAuth0 color="#EB5424" /> },
                {
                  name: "MFA",
                  icon: <SiGoogleauthenticator color="#4285F4" />,
                },
                {
                  name: "Role-Based Access",
                  icon: <SiKeycloak color="#FF6F00" />,
                },
              ],
            },
            {
              icon: "💳",
              title: "Payments & Comms",
              skills: [
                { name: "Stripe", icon: <SiStripe color="#008CDD" /> },
                { name: "Razorpay", icon: <SiRazorpay color="#0B72E7" /> },
                {
                  name: "Twilio",
                  icon: (
                    <img
                      src="/tech/twilio.svg"
                      alt="Twilio"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                {
                  name: "SendGrid",
                  icon: (
                    <img
                      src="/tech/sendgrid.svg"
                      alt="SendGrid"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                { name: "Mailchimp", icon: <SiMailchimp color="#FFE01B" /> },
              ],
            },
            {
              icon: "🤖",
              title: "AI & Third-Party",
              skills: [
                {
                  name: "OpenAI APIs",
                  icon: (
                    <img
                      src="/tech/openai.svg"
                      alt="OpenAI"
                      style={{ width: "20px", height: "20px" }}
                    />
                  ),
                },
                { name: "RapidAPI", icon: <SiPostman color="#FF6C37" /> },
                {
                  name: "Google Places",
                  icon: <SiGooglemaps color="#4285F4" />,
                },
                { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
                { name: "Resend", icon: <SiResend color="#FFFFFF" /> },
              ],
            },
            {
              icon: "⚡",
              title: "Automation & Low-Code",
              skills: [
                { name: "n8n", icon: <SiN8N color="#FF6C37" /> },
                { name: "Windsurf", icon: <SiWindsurf color="#EA2858" /> },
                {
                  name: "Github copilot",
                  icon: <SiGithubcopilot color="#FF4C29" />,
                },
              ],
            },
          ].map((category, idx) => (
            <StaggerItem key={idx}>
              <motion.div
                className="glass skill-card"
                style={{ padding: "2rem", height: "100%" }}
                whileHover={{
                  y: -6,
                  borderColor: "rgba(0,255,136,0.15)",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                  {category.icon}
                </div>
                <h4
                  style={{
                    fontSize: "1.15rem",
                    marginBottom: "1.25rem",
                    fontWeight: "700",
                  }}
                >
                  {category.title}
                </h4>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.7rem",
                  }}
                >
                  {category.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        color: "var(--text-secondary)",
                        fontSize: "0.95rem",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "20px",
                          height: "20px",
                          flexShrink: 0,
                        }}
                      >
                        {skill.icon}
                      </span>
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" style={{ padding: "5rem 0" }}>
        <FadeInUp>
          <div className="section-header">
            {/* <p className="section-label">Portfolio</p> */}
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              A selection of {projects.length} production projects showcasing my
              backend engineering work.
            </p>
          </div>
        </FadeInUp>
        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            gap: "2rem",
          }}
        >
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <Link
                href={`/projects/${project.id}`}
                style={{ display: "block" }}
              >
                <motion.div
                  className="glass project-card"
                  style={{
                    padding: "1.5rem",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                    borderColor: "rgba(0,255,136,0.12)",
                  }}
                >
                  {project.image ? (
                    <div className="project-card-image-wrap">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        // style={{ objectFit: "cover" }}
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    </div>
                  ) : (
                    <div className="project-preview">
                      <span className="project-icon">{project.icon}</span>
                    </div>
                  )}
                  <div
                    style={{
                      padding: "1rem 0 0",
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.0rem",
                        color: "var(--accent-color)",
                        marginBottom: "0.4rem",
                        fontWeight: "600",
                      }}
                    >
                      {project.role}
                      {/* {project.duration} &middot; {project.role} */}
                    </div>
                    <h4
                      style={{
                        fontSize: "1.3rem",
                        marginBottom: "0.75rem",
                        fontWeight: "700",
                      }}
                    >
                      {project.title}
                    </h4>
                    <p
                      style={{
                        // color: "var(--text-secondary)",
                        fontSize: "1.0rem",
                        lineHeight: "1.6",
                        marginBottom: "1.25rem",
                        flex: 1,
                      }}
                    >
                      {project.shortDescription}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.4rem",
                        flexWrap: "wrap",
                      }}
                    >
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="tech-tag">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" style={{ padding: "5rem 0" }}>
        <FadeInUp>
          <div
            className="glass contact-card"
            style={{
              padding: "clamp(2rem, 5vw, 4rem)",
              maxWidth: "800px",
              margin: "0 auto",
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            <p className="section-label" style={{ marginBottom: "0.75rem" }}>
              Get in Touch
            </p>
            <h2 className="section-title" style={{ marginBottom: "1rem" }}>
              {"Let's"} Build Something{" "}
              <span className="gradient-text">Amazing</span>
            </h2>
            <p
              style={{
                // color: "var(--text-secondary)",
                maxWidth: "560px",
                margin: "0 auto 1.5rem",
                fontSize: "1.1rem",
                lineHeight: "1.8",
                textAlign: "center",
              }}
            >
              <strong className="availability">
                Available for Full-Time Opportunities
              </strong>
              <br />
              Passionate about building scalable web applications with{" "}
              <strong>React, Next.js, Node.js, and AWS</strong>. If you're
              looking for a developer who loves solving real-world problems,
              let's build something amazing together.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            ></div>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {/* whatsapp */}
              <a
                href="https://wa.me/+919977646601?text=Hi%20Ajay!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <img
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  className="resume-icon"
                />
                Connect on WhatsApp
              </a>
              {/* linkedin */}
              <a
                href="https://in.linkedin.com/in/ajay-dangi-0a4231239"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <img
                  src="/linkedin.png"
                  alt="LinkedIn"
                  className="resume-icon"
                />
                LinkedIn
              </a>
              {/* github */}
              {/* <a
                href="https://github.com/test"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                GitHub
              </a> */}
            </div>
          </div>
        </FadeInUp>
      </section>
    </div>
  );
}
