import type { Metadata } from "next";
import { MotionReveal } from "@/app/components/motion-reveal";
import { Navigation } from "@/app/components/navigation";

export const metadata: Metadata = {
  title: "Projects — Zainab Oyedeji",
  description:
    "A selection of real digital products Zainab Oyedeji has helped build.",
};

const products = [
  {
    category: "Editorial · Photography",
    title: "Fawaz Oyedeji",
    description:
      "A refined portfolio for Nigerian photojournalist Fawaz Oyedeji, presenting documentary work and editorial storytelling.",
    contribution:
      "Built a visual, responsive web experience that makes the photographer’s story, work, and identity easy to discover.",
    type: "editorial",
    tone: "bg-[#efe5da] border-[#dfcfbc]",
    previewTone: "#e5d9c8",
    filter: "editorial",
    url: "https://fawazoyedeji.com/",
  },
  {
    category: "E-commerce · Beauty",
    title: "Beauty Bay Africa",
    description:
      "A complete beauty retail experience spanning skincare, makeup, fragrance, hair care, and curated African and global brands.",
    contribution:
      "Helped deliver a polished shopping experience with product discovery, category browsing, and a conversion-focused store.",
    type: "commerce",
    tone: "bg-[#f3dde8] border-[#e7c1d3]",
    previewTone: "#ecceda",
    filter: "ecommerce",
    url: "https://beautybayafrica.com/",
  },
  {
    category: "AI · Beauty Technology",
    title: "Perfect Skin",
    description:
      "An AI-powered skincare analysis experience that identifies skin concerns and recommends a personalized routine.",
    contribution:
      "Built a modern, guided digital journey that turns selfie analysis into clear insights and tailored skincare recommendations.",
    type: "ai",
    tone: "bg-[#e5e4f3] border-[#cac8e5]",
    previewTone: "#dcdaf1",
    filter: "ai",
    url: "https://perfectskin.beautybayafrica.com",
  },
] as const;

function ProductPreview({
  type,
  tone,
}: {
  type: (typeof products)[number]["type"];
  tone: string;
}) {
  const liveUrl =
    type === "editorial"
      ? "https://fawazoyedeji.com/"
      : type === "commerce"
        ? "https://beautybayafrica.com/"
        : "https://perfectskin.beautybayafrica.com";

  return (
    <div
      className="relative min-h-[220px] overflow-hidden rounded-[18px] border border-white/65 p-4"
      style={{ backgroundColor: tone }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-coral/80" />
          <span className="h-2 w-2 rounded-full bg-[#c9b7a7]" />
          <span className="h-2 w-2 rounded-full bg-[#aebaab]" />
        </div>
        <span className="text-[.62rem] font-bold uppercase tracking-[.12em] text-[#718075]">
          Live project
        </span>
      </div>
      <div className="live-site-frame">
        <iframe
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          src={liveUrl}
          title="Live homepage preview"
        />
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <>
      <Navigation />
      <main>
        <section className="products-hero">
          <div className="shell products-cover">
            <div className="products-cover-copy">
              <p className="eyebrow">A selection of real projects</p>
              <h1>
                Making complex
                <br />
                ideas feel
                <br />
                <em>simple.</em>
              </h1>
              <p>
                Three live products across editorial media, beauty retail, and AI-powered skincare.
              </p>
              <a className="hero-text-link" href="#product-library">
                Explore the collection <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div aria-hidden="true" className="products-cover-art">
              <span className="cover-orbit cover-orbit-one" />
              <span className="cover-orbit cover-orbit-two" />
              <span className="cover-orbit cover-orbit-three" />
              <span className="cover-orbit-center">03</span>
              <span className="cover-orbit-label">LIVE PROJECTS</span>
              <span className="cover-orbit-spark">✳</span>
            </div>
          </div>
          <div className="products-cover-footer shell">
            <span>01 — 03</span>
            <span>Editorial · Commerce · AI</span>
            <span>Scroll to view ↓</span>
          </div>
        </section>

        <section className="product-library" id="product-library" aria-label="Projects">
          <MotionReveal className="shell">
            <div className="product-library-heading">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2>Built for real people.</h2>
              </div>
              <p>
                Browse the projects, then open the live experience to see the work in action.
              </p>
            </div>
            <fieldset className="product-filter">
              <legend className="sr-only">Filter projects by category</legend>
              {[
                ["all", "Everything"],
                ["editorial", "Editorial"],
                ["ecommerce", "E-commerce"],
                ["ai", "AI"],
              ].map(([value, label], index) => (
                <span className="shrink-0" key={value}>
                  <input
                    className="sr-only"
                    defaultChecked={index === 0}
                    id={`product-filter-${value}`}
                    name="product-filter"
                    type="radio"
                  />
                  <label
                    className="inline-flex cursor-pointer items-center rounded-full border border-[#dfd0bd] bg-white/65 px-4 py-2 text-[.78rem] font-semibold text-[#645b52] transition-colors hover:bg-[#f2e3d4]"
                    htmlFor={`product-filter-${value}`}
                  >
                    {label}
                  </label>
                </span>
              ))}
            </fieldset>

            <div className="product-grid motion-stagger">
              {products.map((product, index) => (
                <article
                  className={`product-card ${product.tone}`}
                  data-category={product.filter}
                  key={product.title}
                >
                  <ProductPreview type={product.type} tone={product.previewTone} />
                  <div className="product-card-content">
                    <p className="product-card-category">{product.category}</p>
                    <h2>{product.title}</h2>
                    <p className="product-card-description">{product.description}</p>
                    <details className="product-card-details">
                      <summary>
                        A little more about my role
                        <span aria-hidden="true">+</span>
                      </summary>
                      <p>{product.contribution}</p>
                    </details>
                    <a
                      className="hero-text-link"
                      href={product.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Visit live project <span aria-hidden="true">↗</span>
                    </a>
                    <span className="product-card-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </MotionReveal>
        </section>
      </main>
    </>
  );
}
