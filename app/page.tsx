import { Navigation } from "@/app/components/navigation";
import { PortraitGallery } from "@/app/components/portrait-gallery";
import { CertificationGallery } from "@/app/components/certification-gallery";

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
            className="pointer-events-none absolute -right-[140px] top-10 h-[510px] w-[510px] rounded-full border border-[#e7d8c4] after:absolute after:-right-[72px] after:top-[61px] after:h-[370px] after:w-[370px] after:rounded-full after:border after:border-[#ebdfcd] after:content-[''] max-[600px]:-right-[275px] max-[600px]:top-0 max-[600px]:h-[430px] max-[600px]:w-[430px]"
          />
          <div className="shell relative z-[1] grid grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)] items-center gap-16 max-[800px]:grid-cols-1 max-[800px]:gap-[42px]">
            <div className="soft-arrive">
              <p className="eyebrow">Health tech · Software engineer · Public health researcher</p>
              <h1 className="mb-[22px] max-w-[670px] font-serif text-[clamp(3.25rem,6.5vw,5.7rem)] font-medium leading-[.99] tracking-[-.075em] max-[600px]:text-[clamp(3.1rem,15vw,4.4rem)]">
                Technology with <em className="text-coral not-italic">people</em>{" "}
                at its center.
              </h1>
              <p className="mb-[30px] max-w-[570px] text-[1.05rem] leading-[1.8] text-[#58685f] max-[600px]:text-[.96rem]">
                I’m Zainab Oyedeji—a software engineer with 6+ years building
                reliable digital products, and an MPH candidate focused on
                epidemiology. I’m bringing those disciplines together to build
                health technology that is safer, more useful, and more accountable.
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
            <aside className="soft-arrive-delay relative max-w-[480px] overflow-hidden rounded-[28px_28px_28px_8px] bg-[#46543f] p-6 text-[#fff9ee] shadow-[0_22px_56px_rgba(62,77,57,.2)] max-[600px]:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-coral/55 blur-[1px]"
              />
              <div className="relative z-[1] flex items-center justify-between gap-3">
                <span className="rounded-full bg-lime px-3 py-[6px] text-[.66rem] font-extrabold uppercase tracking-[.13em] text-green-deep">
                  Health Tech
                </span>
                <span className="text-[.7rem] font-semibold uppercase tracking-[.12em] text-[#d4d8c9]">
                  Areas I’m exploring
                </span>
              </div>
              <div className="relative mt-5 h-[215px] overflow-hidden rounded-[20px] bg-[#f2e6d8]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(#d6e2df_1px,transparent_1px)] bg-[size:18px_18px] opacity-55"
                />
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  viewBox="0 0 400 215"
                  fill="none"
                >
                  <path
                    d="M42 145C93 145 91 65 153 65s60 86 119 86 49-58 91-58"
                    stroke="#d7b7c6"
                    strokeWidth="2"
                    strokeDasharray="5 7"
                  />
                  <path
                    d="M28 116h67l16-26 19 56 22-42 16 12h62"
                    stroke="#c56f94"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="4"
                  />
                  <circle cx="256" cy="85" r="43" fill="#f1dce6" />
                  <circle cx="256" cy="85" r="29" fill="#68435c" />
                  <path
                    d="M245 85h8l5-11 8 22 6-11h7"
                    stroke="#fff8ee"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                  />
                  <circle cx="92" cy="145" r="7" fill="#b8a5c0" />
                  <circle cx="153" cy="65" r="7" fill="#c56f94" />
                  <circle cx="315" cy="151" r="7" fill="#b8a5c0" />
                </svg>
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-[6px] text-[.62rem] font-extrabold uppercase tracking-[.1em] text-green-deep">
                  People first
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[#9a607f] px-3 py-[6px] text-[.62rem] font-extrabold uppercase tracking-[.1em] text-white">
                  Evidence led
                </span>
              </div>
              <div className="relative z-[1] pt-5">
                <h2 className="mb-2 font-serif text-[1.75rem] font-medium leading-[1.15] tracking-[-.04em]">
                  Better questions. Safer systems.
                </h2>
                <p className="mb-0 max-w-[400px] text-[.84rem] leading-[1.7] text-[#e5e5d9]">
                  Bringing engineering and epidemiology together to make
                  health technology work better for people.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <div className="border-y border-line bg-white" aria-label="Career highlights">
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
                <strong className={`whitespace-nowrap font-serif text-[2rem] font-normal tracking-[-.06em] max-[600px]:min-w-[90px] max-[600px]:text-[1.8rem] ${index === 2 ? "text-coral" : "text-green-deep"}`}>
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
                  is health technology: asking not only whether a system works,
                  but for whom, under what conditions, and with what safeguards.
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

        <section className="bg-[#f3f7f5] py-[105px] max-[600px]:py-[74px]" id="experience">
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
            <div className="grid gap-[14px]">
              {experience.map((job) => (
                <article
                  className="grid grid-cols-[160px_minmax(0,1fr)_125px] gap-7 rounded-[20px] border border-[#eadcc9] bg-[#fffaf3] px-6 py-7 transition duration-200 hover:-translate-y-0.5 hover:border-[#d9c2a8] hover:bg-white hover:shadow-[0_14px_34px_rgba(69,57,43,.1)] max-[800px]:grid-cols-[125px_minmax(0,1fr)] max-[800px]:gap-4 max-[600px]:grid-cols-1 max-[600px]:gap-1 max-[600px]:px-5 max-[600px]:py-[23px]"
                  key={job.company}
                >
                  <p className="pt-1 text-[.76rem] font-bold tracking-[.02em] text-[#53675a] max-[600px]:pt-0">
                    {job.dates}
                  </p>
                  <div className="max-[800px]:col-span-2 max-[800px]:col-start-1 max-[800px]:row-start-2 max-[800px]:mt-0 max-[600px]:col-span-1 max-[600px]:row-start-3 max-[600px]:mt-3">
                    <h3 className="mb-[3px] font-serif text-[1.48rem] font-normal tracking-[-.035em]">
                      {job.title}
                    </h3>
                    <p className="mb-[11px] text-[.8rem] font-extrabold text-green">
                      {job.company}
                    </p>
                    <p className="mb-3 max-w-[660px] text-[.86rem] leading-[1.75] text-[#526158]">
                      {job.description}
                    </p>
                    <p className="mb-0 max-w-[670px] border-l-2 border-[#d8c3b8] pl-[13px] text-[.81rem] font-semibold leading-[1.65] text-[#526258]">
                      {job.outcome}
                    </p>
                  </div>
                  <div className="pt-[5px] text-right text-[.75rem] font-medium text-[#69766d] max-[800px]:col-start-2 max-[800px]:row-start-1 max-[800px]:text-left max-[600px]:col-start-1 max-[600px]:row-start-2">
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
              <article className="min-h-[220px] rounded-[20px] border border-[#ead9c6] bg-[#f6e9dc] p-[27px] max-[600px]:min-h-0">
                <p className="mb-[26px] text-[.7rem] font-bold uppercase tracking-[.12em] text-green">
                  2026 — 2027
                </p>
                <h3 className="mb-2 font-serif text-[1.6rem] font-normal leading-[1.18] tracking-[-.04em]">
                  Master of Public Health
                </h3>
                <p className="mb-2 text-[.85rem] text-muted">
                  Miva Open University · Specialization in Epidemiology
                </p>
                <span className="mt-2 inline-block rounded-full bg-[#e8ece5] px-2.5 py-[5px] text-[.75rem] font-bold text-green-deep">
                  5.00 / 5.00 · First-semester Dean’s Standing
                </span>
                <p className="mt-[17px] text-[.85rem] text-muted">
                  Relevant coursework includes survey and research methods,
                  foundations of public health, programme design, and
                  epidemiology.
                </p>
              </article>
              <article className="min-h-[220px] rounded-[20px] border border-[#e5dbe4] bg-[#f0eaf0] p-[27px] max-[600px]:min-h-0">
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
                Professional learning in digital health, AI, ethics, and
                disaster risk reduction.
              </p>
            </div>
            <CertificationGallery items={certifications} />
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
              {([
                [
                  "Frontend engineering",
                  ["JavaScript", "TypeScript", "React", "Next.js", "Vue", "Nuxt", "React Native", "Redux", "Tailwind CSS", "SCSS", "Material UI", "Ant Design"],
                  "bg-[#f5e8da]",
                ],
                [
                  "Backend & delivery",
                  ["Node.js", "Express", "REST APIs", "API testing", "Authentication", "MongoDB", "MySQL", "Firebase", "Docker", "Git", "GitHub Actions", "AWS S3"],
                  "bg-[#e9eee7]",
                ],
                [
                  "Research & governance",
                  ["Epidemiology", "Research methods", "Health technology", "Digital health ethics", "Disaster risk", "Regulatory alignment", "Technical writing"],
                  "bg-[#f0eaf0]",
                ],
              ] as const).map(([title, skills, tone]) => (
                <article
                  className={`rounded-[20px] border border-[#e7ddcf] p-[22px] ${tone}`}
                  key={title}
                >
                  <h3 className="mb-4 font-serif text-[1.25rem] font-normal">
                    {title}
                  </h3>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {skills.map((skill) => (
                      <li
                        className="rounded-full border border-white/75 bg-white/75 px-2.5 py-[5px] text-[.72rem] font-semibold text-[#536158]"
                        key={skill}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="my-[55px] bg-[#f2e6d8] py-[82px] max-[600px]:my-[35px] max-[600px]:py-[58px]"
          id="off-the-clock"
          aria-labelledby="off-the-clock-heading"
        >
          <div className="shell">
            <div className="mb-9 flex items-end justify-between gap-8 max-[800px]:flex-col max-[800px]:items-start max-[800px]:gap-4">
              <div>
                <p className="eyebrow mb-[15px]">Off the clock</p>
                <h2 className="section-title" id="off-the-clock-heading">
                  A little more me.
                </h2>
              </div>
              <p className="mb-1 max-w-[390px] text-[.9rem] leading-[1.75] text-muted">
                Movie nights, comfort rewatches, and whatever’s on repeat.
                A tiny corner for the fun stuff.
              </p>
            </div>

            <PortraitGallery />

            <div className="grid grid-cols-[minmax(0,.85fr)_minmax(0,.85fr)_minmax(0,1.3fr)] gap-4 max-[800px]:grid-cols-2 max-[600px]:grid-cols-1">
              <article className="overflow-hidden rounded-[22px] border border-[#ead3c1] bg-[#fff7ef] p-4 transition-transform duration-200 hover:-translate-y-1">
                <div className="relative mb-4 grid h-[155px] place-items-center overflow-hidden rounded-[14px] bg-[#eed3c0]">
                  <span className="absolute -left-5 -top-10 h-36 w-36 rounded-full bg-[#c66d4f]/35" />
                  <span className="absolute -bottom-14 -right-3 h-40 w-40 rounded-full bg-[#edd08e]/80" />
                  <div className="relative grid h-[95px] w-[74px] place-items-center rounded-[8px] border border-white/70 bg-[#faf9f6]/85 shadow-[0_12px_26px_rgba(80,56,42,.08)]">
                    <span className="font-serif text-[2rem] text-coral">01</span>
                  </div>
                </div>
                <p className="mb-1 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-coral">
                  Recent watch
                </p>
                <h3 className="mb-1 font-serif text-[1.3rem] font-normal tracking-[-.03em]">
                  Your latest movie
                </h3>
                <p className="mb-0 text-[.78rem] text-muted">
                  Add a recent watch here.
                </p>
              </article>

              <article className="overflow-hidden rounded-[22px] border border-[#e3d9e3] bg-[#f8f3f8] p-4 transition-transform duration-200 hover:-translate-y-1">
                <div className="relative mb-4 grid h-[155px] place-items-center overflow-hidden rounded-[14px] bg-[#e4dce9]">
                  <span className="absolute -right-6 -top-12 h-36 w-36 rounded-full border border-[#71839a]/30 shadow-[0_0_0_15px_rgba(113,131,154,.09),0_0_0_32px_rgba(113,131,154,.06)]" />
                  <div className="relative grid h-[95px] w-[74px] place-items-center rounded-[8px] border border-white/80 bg-[#faf9f6] shadow-[0_12px_26px_rgba(46,48,89,.08)]">
                    <span className="font-serif text-[2rem] text-blue">★</span>
                  </div>
                </div>
                <p className="mb-1 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-blue">
                  All-time favorite
                </p>
                <h3 className="mb-1 font-serif text-[1.3rem] font-normal tracking-[-.03em]">
                  The comfort rewatch
                </h3>
                <p className="mb-0 text-[.78rem] text-muted">
                  Add your favorite movie here.
                </p>
              </article>

              <article className="rounded-[22px] border border-[#d5a18b] bg-[#bc6548] p-5 text-[#fff8ee] max-[800px]:col-span-2 max-[600px]:col-span-1">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="mb-1 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-[#f6ddc9]">
                      A little playlist
                    </p>
                    <h3 className="mb-0 font-serif text-[1.45rem] font-normal tracking-[-.035em]">
                      Top five on repeat
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/15 text-[#fff2d9]"
                  >
                    ♫
                  </span>
                </div>
                <ol className="m-0 list-none p-0">
                  {Array.from({ length: 5 }, (_, index) => (
                    <li
                      className="flex items-center gap-3 border-t border-white/20 py-[11px]"
                      key={index}
                    >
                      <span className="w-5 font-serif text-[.78rem] text-[#f1c8b6]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[.8rem] text-[#fff8ee]">
                        Song title <span className="text-[#f1d5c4]">· Artist</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
            <p className="mb-0 mt-4 text-[.72rem] text-[#756b62]">
              These are just placeholders for now—swap in your own picks anytime.
            </p>
          </div>
        </section>

        <section className="pb-20 pt-[25px] max-[600px]:pb-14" id="contact">
          <div className="shell">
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
          <span>Health tech · Software engineering · Public health</span>
        </div>
      </footer>
    </>
  );
}
