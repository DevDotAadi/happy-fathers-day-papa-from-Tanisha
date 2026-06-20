import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Father's Day, Papa! ❤️",
  description: "A nostalgic, interactive memory book and emotional tribute to the greatest father.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Load Google Fonts at runtime to prevent compilation connection timeouts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Outfit:wght@400;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-warm-cream text-warm-brown overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
