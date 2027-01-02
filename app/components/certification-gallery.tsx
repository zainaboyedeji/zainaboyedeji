"use client";

import { useState } from "react";

type Certification = {
  title: string;
  provider: string;
  imageUrl: string;
};

type CertificationGalleryProps = {
  items: Certification[];
};

function CertificatePreview({
  item,
}: {
  item: Certification;
}) {
  return (
    <a
      aria-label={`Open ${item.title} certificate in a new tab`}
      className="soft-arrive relative grid aspect-[1.45] min-h-[260px] place-items-center overflow-hidden rounded-[22px] border border-line bg-[#fff1f7] p-3 shadow-[0_16px_40px_rgba(99,53,76,.09)] max-[600px]:aspect-[1.2] max-[600px]:min-h-[250px]"
      href={item.imageUrl}
      key={item.title}
      rel="noopener noreferrer"
      target="_blank"
    >
      <img
        alt={`${item.title} certificate`}
        className="h-full w-full rounded-[12px] object-contain"
        decoding="async"
        src={item.imageUrl}
      />
    </a>
  );
}

export function CertificationGallery({
  items,
}: CertificationGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];

  if (!activeItem) {
    return null;
  }

  return (
    <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(250px,.8fr)] gap-5 max-[800px]:grid-cols-1">
      <CertificatePreview item={activeItem} />

      <div className="certificate-controls flex flex-col justify-center rounded-[22px] border border-line bg-[#fffafd] p-6 max-[600px]:p-5">
        <p className="mb-2 text-[.65rem] font-extrabold uppercase tracking-[.13em] text-green">
          A small certificate gallery
        </p>
        <h3 className="mb-2 font-serif text-[1.7rem] font-normal leading-[1.12] tracking-[-.045em]">
          Browse your certificates.
        </h3>
        <p className="mb-5 text-[.82rem] leading-[1.65] text-muted">
          Select a certificate to preview it, then click the image to open the
          original in a new tab.
        </p>

        <div
          aria-label="Choose a certificate preview"
          className="grid gap-2"
          role="group"
        >
          {items.map((item, index) => (
            <button
              aria-pressed={activeIndex === index}
              className={`grid grid-cols-[48px_1fr] items-center gap-3 rounded-[14px] border p-3 text-left transition duration-200 hover:-translate-y-0.5 ${
                activeIndex === index
                  ? "border-green-deep bg-[#e8ece5]"
                  : "border-line bg-white/65 hover:bg-white"
              }`}
              key={item.title}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <span className="grid aspect-[1.3] place-items-center overflow-hidden rounded-[7px] border border-line bg-[#fff1f7] p-1.5">
                <img
                  alt=""
                  className="h-full w-full object-contain"
                  decoding="async"
                  loading="lazy"
                  src={item.imageUrl}
                />
              </span>
              <span>
                <span className="mb-1 block text-[.78rem] font-bold leading-[1.4] text-ink">
                  {item.title}
                </span>
                <span className="block text-[.68rem] leading-[1.4] text-muted">
                  {item.provider}
                </span>
              </span>
            </button>
          ))}
        </div>

        <p aria-live="polite" className="mb-0 mt-4 text-[.7rem] text-muted">
          Preview {String(activeIndex + 1).padStart(2, "0")} of{" "}
          {String(items.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
