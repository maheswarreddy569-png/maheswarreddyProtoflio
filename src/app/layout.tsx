import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mula Maheswar Reddy | QA Automation Engineer & Full Stack Developer",
  description:
    "Personal portfolio of Mula Maheswar Reddy — QA Automation Engineer, Full Stack Web Developer, and Software Developer specializing in Next.js, React, MERN Stack, Java, Selenium WebDriver, TestNG, and Maven.",
  keywords: [
    "Mula Maheswar Reddy",
    "QA Automation Engineer",
    "Full Stack Web Developer",
    "Software Developer",
    "Selenium WebDriver",
    "Next.js",
    "React.js",
    "Java Developer",
    "MERN Stack",
    "Portfolio",
  ],
  authors: [{ name: "Mula Maheswar Reddy" }],
  openGraph: {
    title: "Mula Maheswar Reddy | QA Automation Engineer & Full Stack Developer",
    description:
      "Building Digital Experiences Through Code, Creativity & Innovation. Explore full-stack web applications, QA automation suites, and interactive 3D web experiences.",
    type: "website",
    locale: "en_IN",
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
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col selection:bg-[#E50914] selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
