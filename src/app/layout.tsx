import type { Metadata } from "next";
import "./globals.css";

const language = 'en';
export const metadata: Metadata = {
  title: 'Immersions',
  description: 'European hybrid music network for cultural peripheries',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={language}>
      {children}
    </html>
  );
}
