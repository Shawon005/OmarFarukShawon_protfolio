import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Omar Faruk Shawon | Full-Stack Developer",
  description: "Full-stack web and mobile developer building fast, scalable, and thoughtfully crafted digital products.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <meta name="google-site-verification" content="qq4n9LNdH2RufuCoTrhEmXmEFGpzscQbklRBbKKcelQ" />
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
