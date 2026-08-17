import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Potnuru Mohith | Software Developer & AI Enthusiast",
  description: "Transforming ideas into reality with Python, OpenCV, and Full-Stack Engineering. Software Developer specializing in AI & GenAI.",
  keywords: ["Potnuru Mohith", "Software Developer", "AI", "GenAI", "Python", "OpenCV", "Full-Stack", "Portfolio"],
  authors: [{ name: "Potnuru Mohith" }],
  openGraph: {
    title: "Potnuru Mohith | Software Developer & AI Enthusiast",
    description: "Transforming ideas into reality with Python, OpenCV, and Full-Stack Engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
