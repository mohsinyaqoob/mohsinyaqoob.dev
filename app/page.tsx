"use client"
import Link from "next/link"
import { useEffect, useRef, useState, useCallback } from "react"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("intro")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: "0px 0px -20% 0px" },
    )

    sectionsRef.current.forEach((section) => {
      if (section && observerRef.current) observerRef.current.observe(section)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDark(prev => !prev)
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  const workExperience = [
    {
      year: "2024",
      role: "Senior Full Stack Engineer",
      company: "Laminar Projects",
      location: "London, UK",
      description:
        "Leading end-to-end development for Shape construction management platform. Built real-time features and established comprehensive testing infrastructure with 90% code coverage.",
      highlights: [
        "React, TypeScript, Next.js for Shape platform",
        "Testing: Jest, React Testing Library, Cypress",
        "Feature flag system using Flipt",
        "WCAG 2.1 AA compliance & performance optimization",
        "CI/CD pipelines reducing deployment time by 40%",
      ],
      tech: ["React", "Next.js", "TypeScript", "Jest", "Cypress"],
    },
    {
      year: "2021",
      role: "Full Stack Developer",
      company: "QSS Inc.",
      location: "Noida, India",
      description:
        "Drove backend architecture for ImagesBazaar, India's largest stock image repository. Optimized search algorithms and built high-performance Chrome extensions.",
      highlights: [
        "Reduced search response time from 4s to 100ms",
        "Redis caching & query optimization",
        "Chrome Extension with React & Redux",
        "Design system using Material UI",
        "Healthcare apps with WebSocket & PostgreSQL",
      ],
      tech: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Redux"],
    },
    {
      year: "2019",
      role: "Software Engineer",
      company: "CodeMites",
      location: "Srinagar, India",
      description:
        "Built responsive web applications following Agile methodologies. Implemented RESTful APIs and UI components with focus on mobile-first design.",
      highlights: [
        "React & Redux applications",
        "Express.js & Prisma ORM",
        "Tailwind CSS & SCSS implementations",
        "Cross-browser compatibility",
        "Code reviews & best practices documentation",
      ],
      tech: ["React", "Node.js", "Express", "Tailwind CSS", "Prisma"],
    },
  ]

  const skillGroups = [
    {
      category: "Frontend",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Redux",
        "Tailwind CSS",
        "Material UI",
        "SCSS",
        "Webpack",
        "Jest",
        "Cypress",
        "HTML5",
        "WCAG Accessibility",
      ],
    },
    {
      category: "Backend & DevOps",
      skills: [
        "Node.js",
        "Express",
        "NestJS",
        "REST APIs",
        "GraphQL",
        "PostgreSQL",
        "Redis",
        "Prisma ORM",
        "Git",
        "CI/CD",
        "GoCD",
        "GitHub Actions",
        "Docker",
        "Turborepo",
      ],
    },
    {
      category: "Methodologies",
      skills: [
        "Agile",
        "Scrum",
        "TDD",
        "Clean Code",
        "System Design",
        "Performance Optimization",
        "Technical Leadership",
        "Code Review",
      ],
    },
    {
      category: "Languages",
      skills: ["English (Fluent)", "Urdu (Native)", "Hindi (Native)"],
    },
  ]

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "@mohsinyaqoob",
      url: "https://linkedin.com/in/mohsinyaqoob",
    },
    { name: "GitHub", handle: "@mohsinyaqoob", url: "https://github.com/mohsinyaqoob" },
    { name: "Email", handle: "hi@mohsinyaqoob.com", url: "mailto:hi@mohsinyaqoob.com" },
    { name: "Location", handle: "Srinagar, J&K, India", url: "#location" },
  ]

  const interests = [
    "Badminton",
    "Trekking",
    "Sports Analytics",
    "Photography",
    "Open-source Contribution",
    "Community Outreach",
  ]

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-foreground focus:text-background">
        Skip to main content
      </a>

      <div className="min-h-screen bg-background text-foreground relative">
        <nav
          className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block"
          aria-label="Page sections"
        >
          <ul className="flex flex-col gap-4">
            {["intro", "work", "skills", "connect"].map((section) => (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className={`w-2 h-8 rounded-full transition-all duration-500 ${activeSection === section ? "bg-foreground" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    }`}
                  aria-label={`Navigate to ${section} section`}
                  aria-current={activeSection === section ? "true" : "false"}
                />
              </li>
            ))}
          </ul>
        </nav>

        <main id="main-content" className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
          <header
            id="intro"
            ref={(el) => (sectionsRef.current[0] = el)}
            className="min-h-screen flex items-center opacity-0"
          >
            <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
              <div className="lg:col-span-3 space-y-6 sm:space-y-8">
                <div className="space-y-3 sm:space-y-2">
                  <p className="text-sm text-muted-foreground font-mono tracking-wider">SOFTWARE ENGINEER / 2025</p>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                    Mohsin <span className="text-muted-foreground">Yaqoob</span>
                  </h1>
                </div>

                <div className="space-y-6 max-w-md">
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                    Full Stack Engineer crafting scalable web applications at the intersection of
                    <span className="text-foreground"> performance</span>,
                    <span className="text-foreground"> accessibility</span>, and
                    <span className="text-foreground"> clean architecture</span>.
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></span>
                      <span>Available for work</span>
                    </div>
                    <div>Srinagar, India</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
                <div className="space-y-4">
                  <h2 className="text-sm text-muted-foreground font-mono">CURRENTLY</h2>
                  <div className="space-y-2">
                    <p className="text-foreground">Senior Full Stack Engineer</p>
                    <p className="text-muted-foreground">@ Laminar Projects</p>
                    <time className="text-xs text-muted-foreground" dateTime="2024-10">Oct 2024 — Present</time>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-sm text-muted-foreground font-mono">EXPERTISE</h2>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"].map((skill) => (
                      <li key={skill}>
                        <span className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </header>

          <section
            id="work"
            ref={(el) => (sectionsRef.current[1] = el)}
            className="min-h-screen py-20 sm:py-32 opacity-0"
            aria-labelledby="work-heading"
          >
            <div className="space-y-12 sm:space-y-16">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <h2 id="work-heading" className="text-3xl sm:text-4xl font-light">Work Experience</h2>
                <p className="text-sm text-muted-foreground font-mono">2019 — 2025</p>
              </div>

              <div className="space-y-8 sm:space-y-12">
                {workExperience.map((job, index) => (
                  <article
                    key={index}
                    className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                  >
                    <div className="lg:col-span-2">
                      <time className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                        {job.year}
                      </time>
                    </div>

                    <div className="lg:col-span-6 space-y-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-medium">{job.role}</h3>
                        <p className="text-muted-foreground">
                          {job.company} • {job.location}
                        </p>
                      </div>
                      <p className="text-muted-foreground leading-relaxed max-w-lg">{job.description}</p>
                      <ul className="text-sm text-muted-foreground space-y-1" role="list">
                        {job.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-foreground mt-1" aria-hidden="true">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0" role="list" aria-label="Technologies used">
                      {job.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs text-muted-foreground rounded group-hover:border-muted-foreground/50 transition-colors duration-500"
                          role="listitem"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            id="skills"
            ref={(el) => (sectionsRef.current[2] = el)}
            className="min-h-screen py-20 sm:py-32 opacity-0"
            aria-labelledby="skills-heading"
          >
            <div className="space-y-12 sm:space-y-16">
              <h2 id="skills-heading" className="text-3xl sm:text-4xl font-light">Technical Skills</h2>

              <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
                {skillGroups.map((skillGroup, index) => (
                  <div key={index} className="space-y-6">
                    <h3 className="text-xl sm:text-2xl font-medium">{skillGroup.category}</h3>
                    <ul className="flex flex-wrap gap-3" role="list">
                      {skillGroup.skills.map((skill) => (
                        <li key={skill}>
                          <span className="px-4 py-2 text-sm border border-border rounded-full hover:border-muted-foreground/50 hover:bg-muted/50 transition-all duration-300">
                            {skill}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="connect"
            ref={(el) => (sectionsRef.current[3] = el)}
            className="py-20 sm:py-32 opacity-0"
            aria-labelledby="connect-heading"
          >
            <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
              <div className="space-y-6 sm:space-y-8">
                <h2 id="connect-heading" className="text-3xl sm:text-4xl font-light">Let's Connect</h2>

                <div className="space-y-6">
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                    Always interested in new opportunities, collaborations, and conversations about full-stack
                    development, system architecture, and open-source contribution.
                  </p>

                  <address className="space-y-4 not-italic">
                    <Link
                      href="mailto:hi@mohsinyaqoob.com"
                      className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                    >
                      <span className="text-base sm:text-lg">hi@mohsinyaqoob.com</span>
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>

                    <Link
                      href="tel:+919055404321"
                      className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                    >
                      <span className="text-base sm:text-lg">(+91) 905-540-4321</span>
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </address>
                </div>
              </div>

              <div className="space-y-6 sm:space-y-8">
                <h3 className="text-sm text-muted-foreground font-mono">CONNECT WITH ME</h3>

                <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Social media links">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.name}
                      href={social.url}
                      className="group p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
                      target={social.url.startsWith('http') ? "_blank" : undefined}
                      rel={social.url.startsWith('http') ? "noopener noreferrer" : undefined}
                    >
                      <div className="space-y-2">
                        <span className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                          {social.name}
                        </span>
                      </div>
                    </Link>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-border/50 space-y-4">
                  <h3 className="text-sm text-muted-foreground font-mono">INTERESTS & HOBBIES</h3>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {interests.map((interest) => (
                      <li key={interest}>
                        <span className="px-3 py-1 text-xs border border-border rounded-full">
                          {interest}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <footer className="py-12 sm:py-16 border-t border-border">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">© 2025 Mohsin Yaqoob. All rights reserved.</p>
                <p className="text-xs text-muted-foreground">Full Stack Engineer | Srinagar, India</p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={toggleTheme}
                  className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                  aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                  aria-pressed={isDark}
                >
                  {isDark ? (
                    <svg
                      className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                        aria-hidden="true"
                    >
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  )}
                </button>

                <button
                  className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                  aria-label="Open chat"
                >
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </footer>
        </main>

        <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none" aria-hidden="true"></div>
      </div>
    </>
  )
}