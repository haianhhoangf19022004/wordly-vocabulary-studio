import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Sorella English for Spa", description: "Ứng dụng học tiếng Anh giao tiếp dành cho kỹ thuật viên Spa Sorella." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
