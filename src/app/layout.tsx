import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vishal Jangid | Full Stack Developer & Technical Lead",
  description: "Portfolio of Vishal Jangid, a passionate full stack developer with MERN stack and Next.js expertise. Specializing in scalable web apps and AI integration.",
  keywords: ["Vishal Jangid", "Full Stack Developer", "MERN Stack", "Next.js", "React", "Node.js", "Portfolio", "Technical Lead"],
  authors: [{ name: "Vishal Jangid", url: "https://vishaljangid.com" }],
  creator: "Vishal Jangid",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vishaljangid.com",
    title: "Vishal Jangid | Full Stack Developer",
    description: "Portfolio of Vishal Jangid, a passionate full stack developer with MERN stack and Next.js expertise.",
    siteName: "Vishal Jangid Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishal Jangid | Full Stack Developer",
    description: "Portfolio of Vishal Jangid, a passionate full stack developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased bg-background text-foreground selection:bg-accent/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
