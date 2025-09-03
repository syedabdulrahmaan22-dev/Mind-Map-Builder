import { Inter } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mind Map Builder - Real-Time Collaborative Whiteboard",
  description:
    "Mind Map Builder is your go-to digital collaboration whiteboard. Create teams, mind maps, invite friends, and collaborate in real-time like never before.",
  keywords: [
    "Mind Maps",
    "collaboration",
    "digital whiteboard",
    "teamwork",
    "real-time collaboration",
    "online mind maps",
  ],
  authors: [{ name: "Mind Map Builder Team", url: "https://boardscape.vercel.app" }],
  creator: "Mind Map Builder Team",
  openGraph: {
    title: "Mind Map Builder - Real-Time Collaborative Whiteboard",
    description:
      "Create teams and mind maps, invite your friends, and collaborate in real-time with Mind Map Builder.",
    url: "https://boardscape.vercel.app",
    type: "website",
    siteName: "Mind Map Builder",
    images: [
      {
        url: "/ss.png",
        width: 1200,
        height: 630,
        alt: "Mind Map Builder - Real-Time Collaboration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mind Map Builder - Real-Time Collaborative Whiteboard",
    description:
      "Create teams and mind maps, invite your friends, and collaborate in real-time with Mind Map Builder.",
    site: "https://boardscape.vercel.app",
    creator: "@CityIsBetter_",
    images: ["/ss.png"],
  },
  robots: "index, follow"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={inter.className}>
        <ClerkProvider>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
