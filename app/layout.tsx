import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WORDLY — Personal Vocabulary Studio",
  description: "A calm, considered space to build your English vocabulary.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
