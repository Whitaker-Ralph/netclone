import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Netclone",
  description: "Admin OTT clone",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <header className="w-full py-4 px-6">
          <div className="max-w-7xl mx-auto">
            <a href="/" className="text-2xl font-bold text-[var(--primary)]">Netclone</a>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
