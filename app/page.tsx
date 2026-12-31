import { Navigation } from "@/app/components/navigation";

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
    title: "How Artificial Intelligence Can Support Healthcare",
    provider:
      "University of Groningen, University of Tartu, OneVision Healthcare & UMCG · FutureLearn · 92% overall score",
  },
  {
    title: "Applied Digital Health Ethics",
    provider: "Digital Medicine Society (DiMe) · Digital Medicine Academy",
  },
  {
    title:
      "Health AI Implementation: A Practical Roadmap for Low-Resource Healthcare Settings",
    provider: "Digital Medicine Society (DiMe) · Digital Medicine Academy",
  },
  {
    title: "Health AI Essentials: A Primer for Aspiring AI Champions",
    provider: "Digital Medicine Society (DiMe) · Digital Medicine Academy",
  },
  {
    title:
      "Resilience of Local Governments: A Multi-Sectoral Approach to Integrate Public Health and Disaster Risk Management",
    provider: "UNITAR · UNDRR · World Health Organization (WHO)",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[15px] w-[15px]"
      viewBox="0 0 20 20"
      fill="none"
    >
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

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <section
          className="relative overflow-hidden py-[102px] max-[800px]:py-[75px] max-[600px]:py-[66px]"
          id="home"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[140px] top-10 h-[510px] w-[510px] rounded-full border border-[#dbe4d2] after:absolute after:-right-[72px] after:top-[61px] after:h-[370px] after:w-[370px] after:rounded-full after:border after:border-[#e2e8dc] after:content-[''] max-[600px]:-right-[275px] max-[600px]:top-0 max-[600px]:h-[430px] max-[600px]:w-[430px]"
          />
          <div className="shell relative z-[1] grid grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)] items-center gap-16 max-[800px]:grid-cols-1 max-[800px]:gap-[42px]">
            <div>
              <p className="eyebrow">Software engineer · Public health researcher</p>
              <h1 className="mb-[22px] max-w-[670px] font-serif text-[clamp(3.25rem,6.5vw,5.7rem)] font-medium leading-[.99] tracking-[-.075em] max-[600px]:text-[clamp(3.1rem,15vw,4.4rem)]">
                Technology with <em className="text-green not-italic">people</em>{" "}
                at its center.
              </h1>
              <p className="mb-[30px] max-w-[570px] text-[1.05rem] leading-[1.8] text-[#58685f] max-[600px]:text-[.96rem]">
                I’m Zainab Oyedeji—a software engineer with 6+ years building
                reliable digital products, and an MPH candidate focused on
                epidemiology. I’m bringing those disciplines together to help
                make health AI safer, more useful, and more accountable.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a className="pill-button" href="#experience">
                  Explore my work <ArrowIcon />
                </a>
                <a
                  className="pill-button pill-button-secondary"
                  href="mailto:zainaboyedejii@gmail.com"
                >
                  Say hello
                </a>
              </div>
            </div>
            <aside className="relative max-w-[480px] rounded-[7px_30px] border border-[#dfe6db] bg-[#fffefa]/80 p-[31px] shadow-[0_20px_60px_rgba(38,61,46,.07)] before:absolute before:-top-[11px] before:left-7 before:h-[5px] before:w-[54px] before:rounded-full before:bg-lime before:content-[''] max-[600px]:p-[25px]">
              <p className="mb-[17px] text-[.7rem] font-bold uppercase tracking-[.12em] text-[#76837a]">
                Where engineering meets public health
              </p>
              <h2 className="mb-3 font-serif text-[1.9rem] font-normal leading-[1.18] tracking-[-.045em]">
                Building a thoughtful bridge to health AI.
              </h2>
              <p className="mb-[23px] text-[.89rem] text-muted">
                Grounded in software delivery, biomedical research, and current
                public health training—not hype.
              </p>
              <ul className="m-0 grid list-none gap-[11px] p-0 text-[.82rem] font-semibold text-[#40554a]">
                {[
                  "Health AI ethics & implementation",
                  "Epidemiology & surveillance frameworks",
                  "AI risk, governance & accountability",
                ].map((item) => (
                  <li className="flex items-center gap-2.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[#94b56c] before:content-['']" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <div className="border-y border-line bg-[#edf0e9]" aria-label="Career highlights">
          <div className="shell grid grid-cols-3 max-[600px]:grid-cols-1 max-[600px]:py-2">
            {[
              ["6+ years", "Building software across fintech, mobility & more"],
              ["5.00 / 5.00", "MPH first-semester GPA · Dean’s Standing"],
              [">80%", "Faster vehicle-platform load times at Moove"],
            ].map(([value, label], index) => (
              <div
                className={`flex min-h-[108px] items-center gap-4 border-r border-line px-[26px] max-[600px]:min-h-[76px] max-[600px]:border-r-0 max-[600px]:border-b max-[600px]:px-0 max-[600px]:py-3 ${
                  index === 0 ? "pl-0" : ""
                } ${index === 2 ? "border-r-0 max-[600px]:border-b-0" : ""}`}
                key={value}
              >
                <strong className="whitespace-nowrap font-serif text-[2rem] font-normal tracking-[-.06em] text-green max-[600px]:min-w-[90px] max-[600px]:text-[1.8rem]">
                  {value}
                </strong>
                <span className="max-w-[155px] text-[.77rem] leading-[1.45] text-[#65736a]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <section className="py-[105px] max-[600px]:py-[74px]" id="about">
          <div className="shell">
            <div className="mb-12 grid grid-cols-[minmax(0,.8fr)_minmax(280px,.55fr)] items-end gap-9 max-[800px]:grid-cols-1 max-[800px]:gap-4 max-[600px]:mb-8">
              <div>
                <p className="eyebrow mb-[15px]">A rare combination</p>
                <h2 className="section-title">
                  Engineering rigor.
                  <br />
                  Public health perspective.
                </h2>
              </div>
              <p className="mb-[3px] max-w-[460px] text-[.95rem] text-muted">
                Different fields. A shared responsibility: make complex
                systems work better for the people who rely on them.
              </p>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(280px,.8fr)] gap-[72px] max-[800px]:grid-cols-1 max-[800px]:gap-[34px]">
              <div className="text-[1.04rem] leading-[1.9] text-[#53635a] [&>p:first-child]:font-serif [&>p:first-child]:text-[1.55rem] [&>p:first-child]:leading-[1.48] [&>p:first-child]:text-[#30483b] max-[600px]:[&>p:first-child]:text-[1.34rem]">
                <p>
                  I bring together the discipline of a software engineer, the
                  curiosity of a researcher, and a growing public health lens.
                </p>
                <p>
                  Over six years, I’ve built and improved products in regulated
                  fintech, mobility, automotive, and other industries. I’ve led
                  frontend standards, collaborated closely with compliance
                  teams, and worked across distributed, international teams.
                </p>
                <p>
                  Now, as a Master of Public Health candidate specializing in
                  epidemiology, I’m deepening my ability to think about
                  evidence, population-level risk, and health systems. My focus
                  is responsible health AI: asking not only whether a system
                  works, but for whom, under what conditions, and with what
                  safeguards.
                </p>
              </div>
              <div className="grid content-start border-t border-line">
                {[
                  ["01", "Evidence before assumptions", "Research methods and measurable outcomes over easy answers."],
                  ["02", "People before the system", "Consider access, context, and the people affected by technology."],
                  ["03", "Safety by design", "Build with reliability, transparency, and accountability in mind."],
                  ["04", "Make complexity usable", "Translate complicated workflows into clear, practical experiences."],
                ].map(([number, title, text]) => (
                  <div className="grid grid-cols-[35px_1fr] gap-[13px] border-b border-line py-[19px]" key={number}>
                    <span className="font-serif text-[.95rem] text-[#829376]">{number}</span>
                    <div>
                      <h3 className="mb-1 text-[.9rem] font-bold">{title}</h3>
                      <p className="mb-0 text-[.8rem] leading-[1.6] text-muted">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#eaf0e8] py-[105px] max-[600px]:py-[74px]" id="experience">
          <div className="shell">
            <div className="mb-12 grid grid-cols-[minmax(0,.8fr)_minmax(280px,.55fr)] items-end gap-9 max-[800px]:grid-cols-1 max-[800px]:gap-4 max-[600px]:mb-8">
              <div>
                <p className="eyebrow mb-[15px]">Selected experience</p>
                <h2 className="section-title">
                  Systems built for
                  <br />
                  real-world work.
                </h2>
              </div>
              <p className="mb-[3px] max-w-[460px] text-[.95rem] text-muted">
                A career making complex products more dependable, from
                regulated financial journeys to platforms serving mobility and
                automotive businesses.
              </p>
            </div>
            <div className="border-t border-[#d3ddd1]">
              {experience.map((job) => (
                <article
                  className="grid grid-cols-[160px_minmax(0,1fr)_125px] gap-7 border-b border-[#d3ddd1] py-7 max-[800px]:grid-cols-[125px_minmax(0,1fr)] max-[800px]:gap-4 max-[600px]:grid-cols-1 max-[600px]:gap-1 max-[600px]:py-[23px]"
                  key={job.company}
                >
                  <p className="pt-1 text-[.76rem] font-semibold tracking-[.02em] text-[#66776b] max-[600px]:pt-0">
                    {job.dates}
                  </p>
                  <div className="max-[800px]:col-span-2 max-[800px]:col-start-1 max-[800px]:row-start-2 max-[800px]:mt-0 max-[600px]:col-span-1 max-[600px]:row-start-3 max-[600px]:mt-3">
                    <h3 className="mb-[3px] font-serif text-[1.48rem] font-normal tracking-[-.035em]">
                      {job.title}
                    </h3>
                    <p className="mb-[11px] text-[.8rem] font-bold text-green">
                      {job.company}
                    </p>
                    <p className="mb-3 max-w-[660px] text-[.86rem] text-[#57675d]">
                      {job.description}
                    </p>
                    <p className="mb-0 max-w-[670px] border-l-2 border-[#9cb87b] pl-[13px] text-[.81rem] font-semibold text-[#354d3e]">
                      {job.outcome}
                    </p>
                  </div>
                  <div className="pt-[5px] text-right text-[.75rem] text-[#738076] max-[800px]:col-start-2 max-[800px]:row-start-1 max-[800px]:text-left max-[600px]:col-start-1 max-[600px]:row-start-2">
                    {job.location}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[105px] max-[600px]:py-[74px]" id="education">
          <div className="shell">
            <div className="mb-12 grid grid-cols-[minmax(0,.8fr)_minmax(280px,.55fr)] items-end gap-9 max-[800px]:grid-cols-1 max-[800px]:gap-4 max-[600px]:mb-8">
              <div>
                <p className="eyebrow mb-[15px]">Education</p>
                <h2 className="section-title">
                  Science, systems
                  <br />
                  &amp; public health.
                </h2>
              </div>
              <p className="mb-[3px] max-w-[460px] text-[.95rem] text-muted">
                Building on a scientific foundation with focused training in
                epidemiology, research, and public health practice.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-[18px] max-[600px]:grid-cols-1">
              <article className="min-h-[220px] rounded-[4px_22px] border border-line bg-[#fffefa] p-[27px] max-[600px]:min-h-0">
                <p className="mb-[26px] text-[.7rem] font-bold uppercase tracking-[.12em] text-green">
                  2026 — 2027
                </p>
                <h3 className="mb-2 font-serif text-[1.6rem] font-normal leading-[1.18] tracking-[-.04em]">
                  Master of Public Health
                </h3>
                <p className="mb-2 text-[.85rem] text-muted">
                  Miva Open University · Specialization in Epidemiology
                </p>
                <span className="mt-2 inline-block rounded-full bg-[#edf3e7] px-2.5 py-[5px] text-[.75rem] font-bold text-[#44623c]">
                  5.00 / 5.00 · First-semester Dean’s Standing
                </span>
                <p className="mt-[17px] text-[.85rem] text-muted">
                  Relevant coursework includes survey and research methods,
                  foundations of public health, programme design, and
                  epidemiology.
                </p>
              </article>
              <article className="min-h-[220px] rounded-[4px_22px] border border-line bg-[#fffefa] p-[27px] max-[600px]:min-h-0">
                <p className="mb-[26px] text-[.7rem] font-bold uppercase tracking-[.12em] text-green">
                  2013 — 2017
                </p>
                <h3 className="mb-2 font-serif text-[1.6rem] font-normal leading-[1.18] tracking-[-.04em]">
                  B.Sc. in Biochemistry
                </h3>
                <p className="mb-2 text-[.85rem] text-muted">
                  Al-Hikmah University · Nigeria
                </p>
                <p className="mt-[17px] text-[.85rem] text-muted">
                  Scientific training in biological systems, laboratory
                  research, analytical evaluation, and research ethics.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="pt-[30px] max-[600px]:pt-[15px]"
          id="certifications"
        >
          <div className="shell">
            <div className="mb-12 grid grid-cols-[minmax(0,.8fr)_minmax(280px,.55fr)] items-end gap-9 max-[800px]:grid-cols-1 max-[800px]:gap-4 max-[600px]:mb-8">
              <div>
                <p className="eyebrow mb-[15px]">Selected certifications</p>
                <h2 className="section-title">Learning for responsible impact.</h2>
              </div>
              <p className="mb-[3px] max-w-[460px] text-[.95rem] text-muted">
                Focused professional learning in trustworthy AI, digital
                health ethics, implementation, and disaster risk reduction.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
              {certifications.map((certification) => (
                <article
                  className="grid grid-cols-[38px_1fr] gap-[14px] border border-line bg-[#fffefa]/70 p-[21px]"
                  key={certification.title}
                >
                  <span
                    aria-hidden="true"
                    className="grid h-[35px] w-[35px] place-items-center rounded-full bg-[#e8efe2] font-serif text-base text-[#547148]"
                  >
                    ✳
                  </span>
                  <div>
                    <h3 className="mb-[5px] text-[.87rem] font-bold leading-[1.5]">
                      {certification.title}
                    </h3>
                    <p className="mb-0 text-[.76rem] leading-[1.5] text-muted">
                      {certification.provider}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-[18px] text-[.77rem] text-muted">
              The health AI course covered trustworthy AI, legal and ethical
              frameworks, algorithmic bias, explainability, and risks of
              overreliance.
            </p>
          </div>
        </section>

        <section className="pt-[55px] max-[600px]:pt-[15px]" aria-labelledby="skills-heading">
          <div className="shell">
            <div className="mb-12 grid grid-cols-[minmax(0,.8fr)_minmax(280px,.55fr)] items-end gap-9 max-[800px]:grid-cols-1 max-[800px]:gap-4 max-[600px]:mb-8">
              <div>
                <p className="eyebrow mb-[15px]">Toolkit</p>
                <h2 className="section-title" id="skills-heading">
                  Tools for thoughtful systems.
                </h2>
              </div>
              <p className="mb-[3px] max-w-[460px] text-[.95rem] text-muted">
                A practical engineering toolkit, complemented by research,
                governance, and collaborative delivery experience.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-[14px] max-[600px]:grid-cols-1">
              {[
                [
                  "Frontend engineering",
                  "JavaScript · TypeScript · React · Next.js · Vue · Nuxt · React Native · Redux · Tailwind CSS · SCSS · Material UI · Ant Design",
                ],
                [
                  "Backend & delivery",
                  "Node.js · Express · REST APIs · API testing · Authentication flows · MongoDB · MySQL · Firebase · Docker · Git · GitHub Actions · AWS S3",
                ],
                [
                  "Research & governance",
                  "Epidemiology · Survey and research methods · Ethical AI · Health AI implementation · Disaster risk reduction · Regulatory alignment · Technical writing",
                ],
              ].map(([title, skills]) => (
                <article
                  className="border-t-2 border-[#8ca777] bg-[#eef1eb] p-[22px]"
                  key={title}
                >
                  <h3 className="mb-3 font-serif text-[1.18rem] font-normal">
                    {title}
                  </h3>
                  <p className="mb-0 text-[.81rem] leading-[1.8] text-muted">
                    {skills}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 pt-[25px] max-[600px]:pb-14" id="contact">
          <div className="shell">
            <div className="relative overflow-hidden rounded-[6px_34px] bg-green-deep px-16 py-[62px] text-[#f6f6ed] max-[600px]:px-[27px] max-[600px]:py-[42px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[90px] -top-[190px] h-[440px] w-[440px] rounded-full border border-white/10 shadow-[0_0_0_36px_rgba(255,255,255,.03),0_0_0_75px_rgba(255,255,255,.03)] max-[600px]:-right-[270px]"
              />
              <p className="eyebrow relative z-[1] text-[#c4d8aa]">
                Let’s connect
              </p>
              <h2 className="relative z-[1] mb-[15px] max-w-[650px] font-serif text-[clamp(2.7rem,5vw,4.5rem)] font-normal leading-[1.02] tracking-[-.065em] max-[600px]:text-[3.2rem]">
                Good work starts with a thoughtful conversation.
              </h2>
              <p className="relative z-[1] mb-[25px] max-w-[520px] text-[.94rem] text-[#c6d2c8]">
                Interested in responsible health AI, public health research, or
                building products that earn people’s trust? I’d love to hear
                from you.
              </p>
              <a
                className="pill-button relative z-[1] border-lime bg-lime text-[#233b2d] hover:bg-[#d3e9a9]"
                href="mailto:zainaboyedejii@gmail.com"
              >
                Email Zainab <ArrowIcon />
              </a>
              <div className="relative z-[1] mt-6 flex flex-wrap gap-[21px]">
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
          </div>
        </section>
      </main>
      <footer className="pb-7 text-[.75rem] text-[#738076]">
        <div className="shell flex justify-between gap-[18px] border-t border-line pt-[18px] max-[600px]:flex-col max-[600px]:gap-[3px]">
          <span>© 2027 Zainab Oyedeji</span>
          <span>Software engineering · Public health · Responsible health AI</span>
        </div>
      </footer>
    </>
  );
}
