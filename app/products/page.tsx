import type { Metadata } from "next";
import { Navigation } from "@/app/components/navigation";

export const metadata: Metadata = {
  title: "Products — Zainab Oyedeji",
  description:
    "A selection of financial, mobility, automotive, and travel products Zainab Oyedeji has helped build.",
};

const products = [
  {
    category: "Fintech · Chrisborough Solution / BlackCod Group",
    title: "Financial operations",
    description:
      "Secure financial journeys for payouts, international remittances, and bulk transfers, built with regulatory requirements in mind.",
    contribution:
      "Partnered across product, design, and compliance to align API contracts and deliver regulatory-ready interfaces.",
    type: "transfers",
    tone: "bg-[#f6e4d7] border-[#ebcdbb]",
    previewTone: "#efd6c5",
    filter: "fintech",
  },
  {
    category: "Investing · Chrisborough Solution / BlackCod Group",
    title: "Diaspora property investing",
    description:
      "Digital workflows that help diaspora customers explore and invest in real estate in Nigeria.",
    contribution:
      "Part of a broader set of secure financial products built for customers across borders.",
    type: "property",
    tone: "bg-[#e9eddf] border-[#d6ddc8]",
    previewTone: "#dbe4d1",
    filter: "fintech",
  },
  {
    category: "Automotive · Carbin Africa",
    title: "Dealer marketplace",
    description:
      "Connected automotive experiences across inventory management, vehicle discovery, rentals, and financing.",
    contribution:
      "Led frontend standards, code reviews, and scalable component and state-management practices.",
    type: "automotive",
    tone: "bg-[#f3ecd8] border-[#e5d9b8]",
    previewTone: "#e9dfbd",
    filter: "automotive",
  },
  {
    category: "Mobility · Moove",
    title: "Driver & vehicle tools",
    description:
      "Driver onboarding and vehicle-management products supporting a global mobility-finance platform.",
    contribution:
      "Scaled onboarding across countries and helped improve vehicle-platform load times from over 60 seconds to under 10 seconds.",
    type: "mobility",
    tone: "bg-[#e5edf0] border-[#cedde2]",
    previewTone: "#d6e2e7",
    filter: "mobility",
  },
  {
    category: "Cooperative finance · Riby Finance",
    title: "Riby-Go",
    description:
      "A cooperative finance dashboard, alongside reusable wallet, banking, and authentication experiences.",
    contribution:
      "Built the Riby-Go dashboard and reusable components for wallet, authentication, and banking workflows.",
    type: "cooperative",
    tone: "bg-[#eee5ed] border-[#dfd0df]",
    previewTone: "#e2d5e3",
    filter: "fintech",
  },
  {
    category: "Travel · Dev Career",
    title: "Travel & hotel booking",
    description:
      "A responsive booking application delivered with a team of four developers.",
    contribution:
      "Led a team of four developers to deliver the responsive booking application.",
    type: "travel",
    tone: "bg-[#f5e2dd] border-[#e9c9be]",
    previewTone: "#edcfc5",
    filter: "travel",
  },
] as const;

function ProductPreview({
  type,
  tone,
}: {
  type: (typeof products)[number]["type"];
  tone: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative min-h-[220px] overflow-hidden rounded-[18px] border border-white/65 p-4`}
      style={{ backgroundColor: tone }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-coral/80" />
          <span className="h-2 w-2 rounded-full bg-[#c9b7a7]" />
          <span className="h-2 w-2 rounded-full bg-[#aebaab]" />
        </div>
        <span className="text-[.62rem] font-bold uppercase tracking-[.12em] text-[#718075]">
          Interface sketch
        </span>
      </div>

      {type === "transfers" && (
        <div className="rounded-[13px] border border-[#e9ece3] bg-white p-3.5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="mb-1 h-2 w-16 rounded-full bg-[#dce4d9]" />
              <div className="h-3 w-28 rounded-full bg-green-deep/90" />
            </div>
            <span className="rounded-full bg-[#edd08e] px-2.5 py-1 text-[.58rem] font-bold text-green-deep">
              Transfers
            </span>
          </div>
          {["International payout", "Bulk transfer", "Recipient details"].map(
            (label, index) => (
              <div
                className="flex items-center justify-between border-t border-[#eff1eb] py-2"
                key={label}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-6 w-6 rounded-lg ${["bg-[#e8b391]", "bg-[#edd08e]", "bg-[#aebaab]"][index]}`}
                  />
                  <span className="text-[.62rem] font-semibold text-[#58675e]">
                    {label}
                  </span>
                </div>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${index === 1 ? "bg-coral" : "bg-[#aebaab]"}`}
                />
              </div>
            ),
          )}
        </div>
      )}

      {type === "property" && (
        <div className="grid grid-cols-[1.05fr_.95fr] gap-3">
          <div className="flex min-h-[150px] flex-col justify-between rounded-[13px] bg-[#e3e7df] p-3">
            <div className="flex h-[88px] items-end justify-center gap-2 overflow-hidden rounded-[9px] bg-[#d2d9ce]">
              <span className="h-14 w-7 rounded-t bg-[#e9e5da]" />
              <span className="h-[70px] w-9 rounded-t bg-[#f7f5ef]" />
              <span className="h-12 w-7 rounded-t bg-[#ded8ce]" />
            </div>
            <span className="h-2 w-24 rounded-full bg-green-deep/60" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-16 rounded-[11px] bg-[#fffdf7] p-3">
              <span className="mb-2 block h-2 w-12 rounded-full bg-[#d9e3ce]" />
              <span className="block h-2 w-20 rounded-full bg-green-deep/75" />
            </div>
            <div className="flex-1 rounded-[11px] bg-[#fffdf7] p-3">
              <span className="mb-3 block h-2 w-16 rounded-full bg-[#d9e3ce]" />
              <span className="block h-1.5 w-full rounded-full bg-[#e8eae4]">
                <span className="block h-1.5 w-2/3 rounded-full bg-[#aebaab]" />
              </span>
              <span className="mt-3 block h-6 rounded-full bg-green-deep" />
            </div>
          </div>
        </div>
      )}

      {type === "automotive" && (
        <div className="grid grid-cols-2 gap-2.5">
          {["bg-[#e5e7e1]", "bg-[#ece5dc]", "bg-[#e7e8e7]", "bg-[#e8ebe4]"].map(
            (tone, index) => (
              <div
                className="rounded-[11px] border border-[#e7e6df] bg-white/80 p-2"
                key={tone}
              >
                <div className={`mb-2 flex h-12 items-end justify-center rounded-[7px] ${tone}`}>
                  <span
                    className={`mb-2 h-4 w-14 rounded-[8px_8px_4px_4px] ${index === 1 ? "bg-[#a88673]" : "bg-[#657a6b]"}`}
                  />
                </div>
                <span className="mb-1 block h-1.5 w-16 rounded-full bg-[#728177]" />
                <span className="block h-1.5 w-10 rounded-full bg-[#dce3d8]" />
              </div>
            ),
          )}
        </div>
      )}

      {type === "mobility" && (
        <div className="grid grid-cols-[.8fr_1.2fr] gap-3">
          <div className="rounded-[12px] bg-green-deep p-3">
            <span className="mb-4 block h-2 w-12 rounded-full bg-white/30" />
            <span className="mb-2 block h-7 w-7 rounded-full bg-lime" />
            <span className="mb-1 block h-2 w-16 rounded-full bg-white/80" />
            <span className="block h-1.5 w-11 rounded-full bg-white/35" />
          </div>
          <div className="rounded-[12px] border border-[#e9ece3] bg-white p-3">
            <span className="mb-4 block h-2 w-20 rounded-full bg-[#dce4d9]" />
            {["Profile", "Documents", "Vehicle"].map((label, index) => (
              <div className="mb-3 flex items-center gap-2" key={label}>
                <span
                  className={`grid h-5 w-5 place-items-center rounded-full text-[.55rem] font-bold ${index < 2 ? "bg-[#e5ebe2] text-green" : "bg-[#efede7] text-[#817c70]"}`}
                >
                  {index < 2 ? "✓" : "3"}
                </span>
                <span className="text-[.6rem] font-semibold text-[#58675e]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "cooperative" && (
        <div className="grid grid-cols-[1fr_.85fr] gap-3">
          <div className="rounded-[13px] bg-[#e6eae2] p-3.5">
            <span className="mb-3 block h-2 w-20 rounded-full bg-[#879b71]" />
            <span className="mb-1 block h-5 w-28 rounded-full bg-green-deep/85" />
            <span className="mb-4 block h-2 w-14 rounded-full bg-[#a9b89c]" />
            <div className="flex gap-2">
              <span className="h-7 w-7 rounded-full bg-[#d8b6a5]" />
              <span className="h-7 w-7 rounded-full bg-[#c6ccd2]" />
              <span className="h-7 w-7 rounded-full bg-[#c4cdb9]" />
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-[13px] bg-white p-3">
            <span className="h-2 w-14 rounded-full bg-[#dce4d9]" />
            <div className="space-y-2">
              <span className="block h-1.5 w-full rounded-full bg-[#edf0e9]" />
              <span className="block h-1.5 w-4/5 rounded-full bg-[#edf0e9]" />
              <span className="block h-1.5 w-3/5 rounded-full bg-[#edf0e9]" />
            </div>
            <span className="h-6 rounded-full bg-green-deep" />
          </div>
        </div>
      )}

      {type === "travel" && (
        <div className="grid grid-cols-[1.1fr_.9fr] gap-3">
          <div className="rounded-[13px] bg-[#e7e8e6] p-3">
            <div className="mb-3 flex h-[74px] items-end justify-center gap-2 overflow-hidden rounded-[9px] bg-[#d5d9d7]">
              <span className="h-10 w-7 rounded-t bg-[#f5f1e8]" />
              <span className="h-14 w-9 rounded-t bg-white" />
              <span className="h-8 w-7 rounded-t bg-[#bdc8b6]" />
            </div>
            <span className="mb-1 block h-2 w-20 rounded-full bg-[#6c7880]" />
            <span className="block h-1.5 w-12 rounded-full bg-[#a5adb0]" />
          </div>
          <div className="flex flex-col justify-between rounded-[13px] border border-[#e9ece3] bg-white p-3">
            <span className="h-2 w-16 rounded-full bg-[#dce4d9]" />
            <div className="space-y-2">
              <span className="block h-6 rounded-md bg-[#f4f5ef]" />
              <span className="block h-6 rounded-md bg-[#f4f5ef]" />
            </div>
            <span className="h-6 rounded-full bg-[#818b99]" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Products() {
  return (
    <>
      <Navigation />
      <main>
        <section className="relative overflow-hidden bg-[#f8eef3] py-[76px] max-[600px]:py-[58px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-[390px] w-[390px] rounded-full border border-[#d9bfa8] after:absolute after:-left-12 after:top-20 after:h-[280px] after:w-[280px] after:rounded-full after:border after:border-[#dfc7b1] after:content-[''] max-[600px]:-right-[260px]"
          />
          <div className="shell relative grid grid-cols-[minmax(0,1fr)_220px] items-center gap-10 max-[800px]:grid-cols-1">
            <div>
              <p className="eyebrow mb-5">Selected product work · 01—06</p>
              <h1 className="mb-5 max-w-[760px] font-serif text-[clamp(3rem,6.2vw,5.2rem)] font-normal leading-[.99] tracking-[-.075em]">
                A closer look at
                <br className="max-[600px]:hidden" /> things I’ve built.
              </h1>
              <p className="mb-0 max-w-[540px] text-[.98rem] leading-[1.8] text-[#655c54]">
                Product stories from fintech, mobility, automotive, and travel.
                The previews are playful sketches—not production screenshots.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="relative mx-auto grid h-[190px] w-[190px] place-items-center rounded-full bg-[#9a607f] text-white shadow-[0_22px_50px_rgba(99,53,76,.14)] max-[800px]:hidden"
            >
              <span className="font-serif text-[7rem] leading-none tracking-[-.1em]">
                06
              </span>
              <span className="absolute -bottom-3 right-[-18px] rotate-[-7deg] rounded-full bg-[#edd08e] px-4 py-2 text-[.65rem] font-extrabold uppercase tracking-[.12em] text-green-deep">
                People-first work
              </span>
            </div>
          </div>
        </section>

        <section className="pb-[105px] pt-10 max-[600px]:pb-[74px]" aria-label="Products">
          <div className="product-showcase shell">
            <fieldset className="product-filter mb-7 flex flex-wrap gap-2 border-0 p-0 max-[600px]:flex-nowrap max-[600px]:overflow-x-auto max-[600px]:pb-2">
              <legend className="sr-only">Filter products by industry</legend>
              {[
                ["all", "Everything"],
                ["fintech", "Fintech"],
                ["automotive", "Automotive"],
                ["mobility", "Mobility"],
                ["travel", "Travel"],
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

            <div className="grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
              {products.map((product, index) => (
                <article
                  className={`product-card rounded-[24px] border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(69,57,43,.11)] max-[600px]:p-3 ${product.tone}`}
                  data-category={product.filter}
                  key={product.title}
                >
                  <ProductPreview type={product.type} tone={product.previewTone} />
                  <div className="px-2 pb-2 pt-5 max-[600px]:px-1">
                    <p className="mb-2 text-[.68rem] font-extrabold uppercase tracking-[.1em] text-green">
                      {product.category}
                    </p>
                    <h2 className="mb-2 font-serif text-[1.55rem] font-normal tracking-[-.045em]">
                      {product.title}
                    </h2>
                    <p className="mb-0 max-w-[520px] text-[.85rem] leading-[1.75] text-muted">
                      {product.description}
                    </p>
                    <details className="group mt-4 border-t border-line pt-3">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[.76rem] font-semibold text-green-deep">
                        A little more about my role
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[1rem] font-normal transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mb-1 mt-3 text-[.78rem] leading-[1.7] text-muted">
                        {product.contribution}
                      </p>
                    </details>
                    <span className="mt-4 inline-block font-serif text-[.82rem] text-[#98a18f]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 max-[600px]:pb-14">
          <div className="shell">
            <div className="rounded-[22px] border border-line bg-[#fff2f7] px-9 py-8 max-[600px]:px-6">
              <p className="mb-2 font-serif text-[1.5rem] tracking-[-.035em] text-green-deep">
                Have a product in mind?
              </p>
              <p className="mb-4 max-w-[530px] text-[.87rem] leading-[1.7] text-muted">
                I’m always interested in thoughtful work at the intersection
                of technology, health, and people.
              </p>
              <a
                className="text-[.85rem] font-bold text-green-deep underline decoration-[#9ab476] underline-offset-4"
                href="mailto:zainaboyedejii@gmail.com"
              >
                Get in touch
              </a>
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
