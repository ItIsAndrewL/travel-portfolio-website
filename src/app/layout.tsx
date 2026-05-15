import type { Metadata } from "next";
import { spaceGrotesk, manrope, courierPrime } from "@/lib/fonts";
import { TopNavBar } from "@/components/layout/TopNavBar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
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
        <TopNavBar />
        <div className="flex-1 flex flex-col pt-16">
          <PageTransition>{children}</PageTransition>
        </div>
        <Footer />
      </body>
    </html>
  );
}
