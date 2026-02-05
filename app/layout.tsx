import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lamda Analytics | Supply Chain Risk Intelligence",
  description:
    "Predict supply chain chaos before it happens. AI-powered risk management using Temporal Graph Networks and 7 specialized agents.",
  keywords: [
    "supply chain",
    "risk management",
    "TGN",
    "AI agents",
    "logistics",
    "predictive analytics",
  ],
  authors: [{ name: "Lamda Analytics" }],
  openGraph: {
    title: "Lamda Analytics | Supply Chain Risk Intelligence",
    description: "Predict supply chain chaos before it happens.",
    type: "website",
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
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
