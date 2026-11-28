import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Rochmat Wahyu Prayogi - Full Stack Developer",
  description: "Portfolio website of Rochmat Wahyu Prayogi, Full Stack Developer & Information Systems graduate from Telkom University Surabaya.",
  keywords: ["Rochmat Wahyu Prayogi", "Full Stack Developer", "Laravel", "Next.js", "Node.js", "React", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} ${jakarta.variable} font-sans bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
