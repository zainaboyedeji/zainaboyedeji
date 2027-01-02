import type { Metadata } from "next";
import { SplashScreen } from "@/app/components/splash-screen";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zainab Oyedeji — Health Tech, Software Engineer & Public Health Researcher",
  description:
    "Zainab Oyedeji is a health tech software engineer and public health researcher focused on useful, responsible digital health products.",
  openGraph: {
    title: "Zainab Oyedeji — Health Tech, Software Engineer & Public Health Researcher",
    description:
      "Building reliable health technology and digital products informed by public health, evidence, and people’s needs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
