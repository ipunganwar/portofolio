import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syaiful Anwar — Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer based in Jakarta with 7+ years of experience building scalable web and mobile applications at DANA Indonesia and high-growth tech startups.",
  keywords: [
    "Syaiful Anwar",
    "Senior Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "Vue.js Developer",
    "Jakarta",
    "Portfolio",
  ],
  authors: [{ name: "Syaiful Anwar" }],
  openGraph: {
    title: "Syaiful Anwar — Senior Frontend Engineer",
    description:
      "7+ years crafting scalable, high-performance web interfaces for fintech and modern tech startups.",
    type: "website",
  },
};

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var theme = stored === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
