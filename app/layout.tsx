import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: {
    default: "CareerOS — AI-Powered Career Operating System",
    template: "%s | CareerOS",
  },
  description:
    "From career confusion to career clarity. Your skills, learning, projects, opportunities, applications and career decisions — connected in one intelligent system.",
  keywords: [
    "CareerOS",
    "AI Career Operating System",
    "Career Roadmap",
    "Skill Gap Analysis",
    "AI Career Agent",
    "Student Career Platform",
  ],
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
      <body className="min-h-full bg-[#050814] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-100">
        {children}
      </body>
    </html>
  );
}
