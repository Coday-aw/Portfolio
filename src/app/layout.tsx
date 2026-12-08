import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Coday Awahmed | Full-Stack Developer (React & C#/ASP.NET Core)";
const description =
  "Portfolio of Coday Awahmed, a full-stack developer in Sweden building web apps with React, TypeScript, C# and ASP.NET Core.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Coday Awahmed", "full-stack developer", "React", "ASP.NET Core", "C#", "Next.js", "Sweden"],
  authors: [{ name: "Coday Awahmed" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_SE",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
