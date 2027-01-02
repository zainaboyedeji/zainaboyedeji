import { CertificationGallery } from "@/app/components/certification-gallery";
import { MotionReveal } from "@/app/components/motion-reveal";
import { Navigation } from "@/app/components/navigation";
import { ExperienceDeck, HeroOrbit } from "@/app/components/portfolio-interactions";
import { PortraitGallery } from "@/app/components/portrait-gallery";

const experience = [
  {
    dates: "Oct 2024 — Present",
    location: "Lagos, Nigeria",
    title: "Software Engineer",
    company: "Chrisborough Solution · BlackCod Group",
    description:
      "Building secure financial products for an SEC-licensed group, including payouts, international remittances, bulk transfers, and diaspora real estate investments.",
    outcome:
      "Partner with engineering, product, design, and compliance to align API contracts and deliver regulatory-ready interfaces.",
  },
  {
    dates: "Aug 2023 — Oct 2024",
    location: "Remote · Newark, USA",
    title: "Software Engineer",
    company: "Carbin Africa",
    description:
      "Developed automotive business workflows spanning inventory, dealer marketplaces, vehicle discovery, rentals, and financing.",
    outcome:
      "Led frontend engineering standards, code reviews, and scalable component and state-management practices.",
  },
  {
    dates: "Jul 2021 — Aug 2023",
    location: "Remote · Dubai, UAE",
    title: "Software Engineer",
    company: "Moove",
    description:
      "Scaled driver onboarding across multiple countries for a global mobility-finance platform, alongside work on vehicle management products.",
    outcome:
      "Improved vehicle-platform load times from over 60 seconds to under 10 seconds—more than an 80% reduction.",
  },
  {
    dates: "Jan 2020 — Jun 2021",
    location: "Lagos, Nigeria",
    title: "Junior Software Engineer",
    company: "Riby Finance",
    description:
      "Built digital finance interfaces for cooperatives, savings groups, associations, and small businesses.",
    outcome:
      "Developed the Riby-Go dashboard and reusable components for wallet, authentication, and banking workflows.",
  },
  {
    dates: "Aug 2019 — Jan 2020",
    location: "Lagos, Nigeria",
    title: "Junior Software Engineer",
    company: "Dev Career",
    description:
      "Contributed to nonprofit web projects and responsive client-side applications.",
    outcome:
      "Led a team of four developers to deliver a travel and hotel booking application.",
  },
  {
    dates: "2013 — 2017",
    location: "Lagos, Nigeria",
    title: "Research Assistant",
    company: "Nigerian Institute of Medical Research",
    description:
      "Supported biomedical research while completing a B.Sc. in Biochemistry.",
    outcome:
      "Assisted with research protocols, laboratory data collection, quantitative analysis, and scientific documentation.",
  },
];

const certifications = [
  {
    title: "Health AI Essentials: A Primer for Aspiring AI Champions",
    provider: "Digital Medicine Society (DiMe)",
    imageUrl:
      "https://res.cloudinary.com/zofm7o2a/image/upload/v1798845007/Zainab-Oyedeji_Health-AI-essentials-038-implementation-for-low-resource-healthcare-settings-8211-Course-1_Health-AI-Essentials-A-Primer-for-Aspiring-AI-Champions_Digital-Medicine-Society-DiMe_page-0001.jpg",
  },
  {
    title: "Capturing the Value of V1C for Healthcare Delivery",
    provider: "Digital Medicine Society (DiMe)",
    imageUrl:
      "https://res.cloudinary.com/zofm7o2a/image/upload/v1798844930/Zainab-Oyedeji_Capturing-the-Value-of-V1C-for-Healthcare-Delivery_Capturing-the-Value-of-V1C-for-Healthcare-Delivery_Digital-Medicine-Society-DiMe_page-0001.jpg",
  },
  {
    title:
      "Health AI Implementation: A Practical Roadmap for Low-Resource Healthcare Settings",
    provider: "Digital Medicine Society (DiMe)",
    imageUrl:
      "https://res.cloudinary.com/zofm7o2a/image/upload/v1798844787/Zainab-Oyedeji_Health-AI-essentials-038-implementation-for-low-resource-healthcare-settings-8211-Course-2_Health-AI-Implementation-A-Practical-Roadmap-for-Low-Resource-Healthcare-Settings_Digital-Medicine-Society-DiMe_page-0001.jpg",
  },
  {
    title: "Applied Digital Health Ethics",
    provider: "Digital Medicine Society (DiMe) · Digital Medicine Academy",
    imageUrl:
      "https://res.cloudinary.com/zofm7o2a/image/upload/v1798844785/Zainab-Oyedeji_Applied-Digital-Health-Ethics_Applied-Ethics-Certificate_Digital-Medicine-Society-DiMe_page-0001.jpg",
  },
  {
    title: "Public Health and Disaster Risk Management",
    provider: "UNITAR · UNDRR · World Health Organization (WHO)",
    imageUrl:
      "https://res.cloudinary.com/zofm7o2a/image/upload/v1798844785/Certificate_of_Completion_-_Public_Health_and_Disaster_Risk_Management_page-0001.jpg",
  },
];

const principles = [
  ["01", "Evidence over assumption", "Ask better questions. Measure what matters."],
  ["02", "People over process", "Start with the context of the people affected."],
  ["03", "Safety is a feature", "Build reliability and accountability in from day one."],
  ["04", "Make the complex clear", "Turn difficult workflows into confident choices."],
];

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue",
      "Nuxt",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "SCSS",
      "Material UI",
      "Ant Design",
    ],
  },
  {
    title: "Backend & delivery",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "API testing",
      "Authentication",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Docker",
      "Git",
      "GitHub Actions",
      "AWS S3",
    ],
  },
  {
    title: "Health & research",
    skills: [
      "Epidemiology",
      "Research methods",
      "Health technology",
      "Digital health ethics",
      "Disaster risk",
      "Regulatory alignment",
      "Technical writing",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 10h11m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PortfolioHome() {
  return (
    <>
      <Navigation />
      <main>
        <section className="hero-stage" id="home">
          <div aria-hidden="true" className="hero-grid-glow" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="hero-kicker-dot" />
                Software engineer <i /> Public health researcher
              </p>
              <h1>
                I build
                <br />
                technology that
                <br />
                <em>feels more human.</em>
              </h1>
              <p className="hero-description">
                I’m Zainab Oyedeji—a software engineer with 6+ years building
                reliable digital products, and an MPH candidate focused on
                epidemiology. I bring both disciplines together to make health
                technology safer, more useful, and more accountable.
              </p>
              <div className="hero-actions">
                <a className="pill-button" href="#experience">
                  Meet the work <ArrowIcon />
                </a>
                <a className="hero-text-link" href="mailto:zainaboyedejii@gmail.com">
                  Start a conversation <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="hero-signature">
                <span>Based in Lagos, Nigeria</span>
                <span>Working across disciplines, borders &amp; ideas</span>
              </div>
            </div>
            <div className="hero-visual">
              <HeroOrbit />
              <span aria-hidden="true" className="hero-visual-caption">
                HUMAN-CENTERED / ALWAYS
              </span>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <div aria-label="Engineering, health, people, evidence, impact" className="signal-marquee">
          <div aria-hidden="true" className="signal-track">
            {Array.from({ length: 2 }, (_, index) => (
              <span className="signal-track-group" key={index}>
                <span>Software engineering</span><i>✳</i>
                <span>Public health</span><i>✳</i>
                <span>People-first technology</span><i>✳</i>
                <span>Evidence-led impact</span><i>✳</i>
              </span>
            ))}
          </div>
        </div>

        <section className="manifesto-section" id="about">
          <MotionReveal className="shell">
            <div className="manifesto-topline">
              <p className="eyebrow">The thread through it all</p>
              <span>01 / 04</span>
            </div>
            <div className="manifesto-layout">
              <h2>
                Better systems
                <br />
                begin with <em>better</em>
                <br />
                questions.
              </h2>
              <div className="manifesto-copy">
                <p className="manifesto-lead">
                  Engineering rigor. Research curiosity. A growing public health
                  lens.
                </p>
                <p>
                  I’ve spent six years building products in regulated fintech,
                  mobility, and automotive. Now, as a Master of Public Health
                  candidate specializing in epidemiology, I’m widening the
                  questions I ask: who does a system serve, under what
                  conditions, and with what safeguards?
                </p>
                <a className="manifesto-link" href="#learning">
                  A little more about my path <span aria-hidden="true">↘</span>
                </a>
              </div>
            </div>
            <div className="principle-grid motion-stagger">
              {principles.map(([number, title, description]) => (
                <details className="principle-card" key={number}>
                  <summary>
                    <span className="principle-index">{number}</span>
                    <strong>{title}</strong>
                    <span aria-hidden="true" className="principle-plus">+</span>
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </MotionReveal>
        </section>

        <section className="experience-section" id="experience">
          <MotionReveal className="shell" direction="left">
            <div className="section-rail">
              <div>
                <p className="eyebrow">A career in motion</p>
                <h2 className="section-heading">
                  Six roles.
                  <br />
                  One throughline.
                </h2>
              </div>
              <p>
                From biomedical research to financial products and mobility
                platforms, each chapter taught me to make complex systems work
                better for people.
              </p>
            </div>
            <ExperienceDeck roles={experience} />
          </MotionReveal>
        </section>

        <section className="selected-work-banner">
          <MotionReveal
            className="shell selected-work-inner"
            direction="right"
          >
            <div className="selected-work-copy">
              <p className="eyebrow">Selected projects · 01—03</p>
              <h2>
                Different systems.
                <br />
                <em>Real people.</em>
              </h2>
              <p>
                Explore live work across editorial media, beauty retail, and AI skincare.
              </p>
              <a className="pill-button" href="/products">
                Explore the projects <ArrowIcon />
              </a>
            </div>
            <div aria-hidden="true" className="work-orbit">
              <span className="work-orbit-number">03</span>
              <span className="work-orbit-label">LIVE PROJECTS</span>
              <span className="work-orbit-ring work-orbit-ring-one" />
              <span className="work-orbit-ring work-orbit-ring-two" />
            </div>
          </MotionReveal>
        </section>

        <section className="learning-section" id="learning">
          <MotionReveal className="shell">
            <div className="section-rail learning-heading">
              <div>
                <p className="eyebrow">Learning in public</p>
                <h2 className="section-heading">
                  Science, systems
                  <br />
                  &amp; public health.
                </h2>
              </div>
              <p>
                Building on a scientific foundation with focused training in
                epidemiology, research, and digital health.
              </p>
            </div>

            <div className="learning-layout">
              <div className="education-timeline motion-stagger" id="education">
                <article className="education-entry education-entry-current">
                  <span className="education-year">2026—27</span>
                  <div>
                    <p className="education-status">IN PROGRESS</p>
                    <h3>Master of Public Health</h3>
                    <p>Miva Open University · Epidemiology</p>
                    <span className="education-honour">
                      5.00 / 5.00 · First-semester Dean’s Standing
                    </span>
                    <p className="education-note">
                      Coursework in research methods, public health programme
                      design, and epidemiology.
                    </p>
                  </div>
                </article>
                <article className="education-entry">
                  <span className="education-year">2013—17</span>
                  <div>
                    <p className="education-status">FOUNDATION</p>
                    <h3>B.Sc. in Biochemistry</h3>
                    <p>Al-Hikmah University · Nigeria</p>
                    <p className="education-note">
                      Scientific training in biological systems, laboratory
                      research, analytical evaluation, and research ethics.
                    </p>
                  </div>
                </article>
              </div>
              <div className="certification-area" id="certifications">
                <div className="certification-heading">
                  <div>
                    <p className="eyebrow">Credentials</p>
                    <h3>Learning for responsible impact.</h3>
                  </div>
                  <span>05 CERTIFICATES</span>
                </div>
                <CertificationGallery items={certifications} />
              </div>
            </div>
          </MotionReveal>
        </section>

        <section
          aria-labelledby="skills-heading"
          className="skills-section"
        >
          <MotionReveal className="shell" direction="left">
            <div className="skills-intro">
              <p className="eyebrow">A practical toolkit</p>
              <h2 className="section-heading" id="skills-heading">
                Tools are only
                <br />
                part of the work.
              </h2>
              <p>
                Open a lane to see the technologies and practices I bring to a
                team.
              </p>
            </div>
            <div className="skill-lanes motion-stagger">
              {skillGroups.map((group, index) => (
                <details className="skill-lane" key={group.title}>
                  <summary>
                    <span className="skill-lane-index">0{index + 1}</span>
                    <span className="skill-lane-title">{group.title}</span>
                    <span className="skill-lane-count">
                      {String(group.skills.length).padStart(2, "0")} skills
                    </span>
                    <span aria-hidden="true" className="skill-lane-toggle">+</span>
                  </summary>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </MotionReveal>
        </section>

        <section
          aria-labelledby="off-the-clock-heading"
          className="offclock-section"
          id="off-the-clock"
        >
          <MotionReveal className="shell" direction="right">
            <div className="offclock-heading">
              <div>
                <p className="eyebrow">Off the clock</p>
                <h2 className="section-heading" id="off-the-clock-heading">
                  The person behind
                  <br />
                  the pixels.
                </h2>
              </div>
              <p>
                A tiny corner for movie nights, comfort rewatches, and whatever
                is on repeat.
              </p>
            </div>
            <PortraitGallery />
            <div className="offclock-notes motion-stagger">
              <article>
                <span>01 / ON SCREEN</span>
                <strong>My latest watch</strong>
                <p>Add a recent movie here.</p>
              </article>
              <article>
                <span>02 / ON REPEAT</span>
                <strong>The comfort rewatch</strong>
                <p>Add your all-time favorite here.</p>
              </article>
              <article className="playlist-note">
                <span>♫ / CURRENT SOUNDTRACK</span>
                <strong>Top five on repeat</strong>
                <p>Swap in the songs you can’t stop playing.</p>
              </article>
            </div>
            <p className="placeholder-note">
              These are placeholders for now—swap in your own picks anytime.
            </p>
          </MotionReveal>
        </section>

        <section className="pb-20 pt-[25px] max-[600px]:pb-14" id="contact">
          <MotionReveal className="shell">
            <div className="relative overflow-hidden rounded-[18px_32px] bg-[#465a4d] px-16 py-[62px] text-[#f6f6ed] max-[600px]:px-[27px] max-[600px]:py-[42px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[90px] -top-[190px] h-[440px] w-[440px] rounded-full border border-white/10 shadow-[0_0_0_36px_rgba(255,255,255,.03),0_0_0_75px_rgba(255,255,255,.03)] max-[600px]:-right-[270px]"
              />
              <p className="eyebrow relative z-[1] text-[#d4ddce]">
                Let’s connect
              </p>
              <h2 className="relative z-[1] mb-[15px] max-w-[650px] font-serif text-[clamp(2.7rem,5vw,4.5rem)] font-normal leading-[1.02] tracking-[-.065em] max-[600px]:text-[3.2rem]">
                Good work starts with a thoughtful conversation.
              </h2>
              <p className="relative z-[1] mb-[25px] max-w-[520px] text-[.94rem] text-[#c6d2c8]">
                Interested in health tech, public health research, or
                building products that earn people’s trust? I’d love to hear
                from you.
              </p>
              <a
                className="pill-button relative z-[1] border-[#f4e5ed] bg-[#f4e5ed] text-[#68435c] hover:bg-[#fff8fb]"
                href="mailto:zainaboyedejii@gmail.com"
              >
                Email Zainab <ArrowIcon />
              </a>
              <div className="motion-stagger relative z-[1] mt-6 flex flex-wrap gap-[21px]">
                {[
                  ["LinkedIn", "https://www.linkedin.com/in/zainab-oyedeji/"],
                  ["GitHub", "https://github.com/zainaboyedeji"],
                  ["ADPList mentoring", "https://adplist.org/mentors/zainab-oyedeji"],
                ].map(([label, href]) => (
                  <a
                    className="text-[.79rem] text-[#dbe4da] underline decoration-[#80968a] underline-offset-4"
                    href={href}
                    key={label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </MotionReveal>
        </section>
      </main>
      <footer className="pb-7 text-[.75rem] text-[#738076]">
        <div className="shell flex justify-between gap-[18px] border-t border-line pt-[18px] max-[600px]:flex-col max-[600px]:gap-[3px]">
          <span>© 2027 Zainab Oyedeji</span>
          <span>Health tech · Software engineering · Public health</span>
        </div>
      </footer>
    </>
  );
}
