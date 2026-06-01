import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Niladri Biswas | Cybersecurity Professional",
  description: "Cybersecurity professional pursuing M.Tech in Information Security. Experienced in threat detection, SOC operations, and security analysis.",
  keywords: "cybersecurity, information security, threat detection, SOC, security analyst",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetBrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-black text-white font-mono">{children}</body>
    </html>
  );
}
