import type { Metadata } from "next";
import "./globals.css";
import "./tokens.css";
import "./tokens.dark.css";

export const metadata: Metadata = {
  title: "Flash Design System Preview",
  description: "Flash e-commerce UI component playground",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
