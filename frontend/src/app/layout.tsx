import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | HIR Media & Innovation Hub",
    default: "HIR Media & Innovation Hub | Official Corporate Platform",
  },
  description:
    "Bringing together media production, creative storytelling, training, and knowledge-sharing under one institutional identity in Hargeisa, Somaliland.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="antialiased min-h-screen bg-hir-canvas text-hir-charcoal font-sans selection:bg-hir-gold selection:text-white">
        {children}
      </body>
    </html>
  );
}
