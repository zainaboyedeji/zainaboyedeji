import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zainab Oyedeji — Software Engineer & Public Health Researcher",
  description:
    "Zainab Oyedeji is a software engineer and public health researcher working at the intersection of health AI, epidemiology, and responsible technology.",
  openGraph: {
    title: "Zainab Oyedeji — Software Engineer & Public Health Researcher",
    description:
      "Building reliable digital products and exploring how public health can help make AI safer, more useful, and more accountable.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
