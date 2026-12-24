import { Bricolage_Grotesque, Hanken_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next"

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rana Talha | Portfolio",
  keywords: [
    "Rana Talha",
    "Portfolio",
    "Mobile App Developer",
    "React Native Expert", 
     "Full Stack Developer", 
     "Frontend Specialist", 
     "Cross-Platform Developer", 
     "Problem Solver"
  ],
  authors: [{ name: "Rana Talha", url: "https://github.com/Talha5t5" }],
  creator: "Rana Talha",
  openGraph: {
    title: "Rana Talha | Portfolio",
    description:
      "Full stack mobile and web developer. React Native, Next.js and Node.js, with 25+ apps built and 7 live on Google Play.",
    url: "https://my-portfolio-wine-omega-55.vercel.app/",
    siteName: "Rana Talha Portfolio",
    images: [
      {
        url: "https://my-portfolio-wine-omega-55.vercel.app/og-rana-talha.png",
        width: 1200,
        height: 630,
        alt: "Rana Talha Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rana Talha | Portfolio",
    images: ["https://my-portfolio-wine-omega-55.vercel.app/og-rana-talha.png"],
  },
  description: "Rana Talha — full stack mobile and web developer. React Native, Next.js and Node.js, with 25+ apps built and 7 live on Google Play.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${hanken.variable} ${geistMono.variable} antialiased`}
      >
       <Toaster position="top-right" theme="light" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
