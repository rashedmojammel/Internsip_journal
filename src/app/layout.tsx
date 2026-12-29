import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Internship Journal — Three Months. Countless Memories.",
  description:
    "A personal digital magazine documenting three months of learning, technical work, people and memories at Divine IT Limited.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
