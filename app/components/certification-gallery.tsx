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
      className="certificate-preview soft-arrive"
      href={item.imageUrl}
      key={item.title}
      rel="noopener noreferrer"
      target="_blank"
    >
      <img
        alt={`${item.title} certificate`}
        className="certificate-preview-image"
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
    <div className="certificate-gallery">
      <CertificatePreview item={activeItem} />

      <div className="certificate-picker-heading">
        <span>Choose a certificate</span>
        <span aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <div
        aria-label="Choose a certificate preview"
        className="certificate-picker motion-stagger"
        role="group"
      >
        {items.map((item, index) => (
          <button
            aria-label={`Preview ${item.title} certificate from ${item.provider}`}
            aria-pressed={activeIndex === index}
            className="certificate-option"
            key={item.title}
            onClick={() => setActiveIndex(index)}
            type="button"
            title={`${item.title} · ${item.provider}`}
          >
            <span className="certificate-option-thumb">
              <img
                alt=""
                className="certificate-option-image"
                decoding="async"
                loading="lazy"
                src={item.imageUrl}
              />
            </span>
            <span className="certificate-option-title">{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
