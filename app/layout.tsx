import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "CareerOS — AI-Powered Career Operating System",
    template: "%s | CareerOS",
  },
  description:
    "CareerOS connects skills, learning, projects, opportunities, applications and interviews into one intelligent career system.",
  keywords: [
    "CareerOS",
    "AI Career Operating System",
    "Career Roadmap",
    "Skill Gap Analysis",
    "AI Career Agent",
    "Student Career Platform",
  ],
  openGraph: {
    title: "CareerOS — AI-Powered Career Operating System",
    description:
      "From career confusion to career clarity. Your skills, learning, projects, opportunities, applications and career decisions — connected in one intelligent system.",
    type: "website",
    siteName: "CareerOS",
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerOS — AI-Powered Career Operating System",
    description:
      "From career confusion to career clarity. One profile, one roadmap, one intelligent career system.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#050505] text-[#F8FAFC] selection:bg-[#007BA7]/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
