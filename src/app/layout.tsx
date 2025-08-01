import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AIChatEnterprise } from "@/components/ai-chat-enterprise";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Solventus Labs - Custom Software & AI Solutions",
  description: "Empower your business with custom web apps, mobile solutions, CRMs, and AI integrations. We build tailored systems that drive growth and efficiency.",
  keywords: ["custom software", "AI integration", "web development", "mobile apps", "CRM", "LLM optimization"],
  authors: [{ name: "Solventus Labs" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen bg-white dark:bg-gray-900">
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <AIChatEnterprise />
      </body>
    </html>
  );
}
