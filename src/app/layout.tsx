import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Countdown Timer - Windows 98",
  description: "Presentation countdown timer with Windows 98 style",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
