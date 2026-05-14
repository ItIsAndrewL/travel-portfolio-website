import type { Metadata } from "next";
import { spaceGrotesk, manrope, courierPrime } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andrew's Digital Field Journal",
  description:
    "Full Stack Software Engineer & Digital Archivist crafting resilient systems at the intersection of precision and exploration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${courierPrime.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-surface font-body">
        {children}
      </body>
    </html>
  );
}
