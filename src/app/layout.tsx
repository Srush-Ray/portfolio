import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./context/ThemeContext";
import FirebaseAnalytics from "./components/firebase-analytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Srushti Raybhoge | Software Engineer & GDE",
  description: "Portfolio of Srushti Raybhoge - Fullstack Engineer, Google Developer Expert in Firebase, and Public Speaker.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <FirebaseAnalytics />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

