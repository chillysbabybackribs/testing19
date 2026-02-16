import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "testing19 — Deploy OpenClaw under 1 minute. Avoid all technical complexi",
  description: "Deploy OpenClaw under 1 minute. Avoid all technical complexity and one-click deploy your own 24/7 active OpenClaw instance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="/" className="text-xl font-bold">
              testing19
            </a>
            <nav className="hidden md:flex items-center gap-6">
          <a href="mailto:savio@simpleclaw.com?subject=testing19%20Support%20Inquiry&body=Hi%2C%0A%0AI%20need%20help%20with%3A%0A%0A" className="text-sm font-medium hover:opacity-80 transition-opacity">Contact Support</a>
            </nav>
            <div className="flex items-center gap-4">
          <a href="mailto:savio@simpleclaw.com?subject=testing19%20Support%20Inquiry&body=Hi%2C%0A%0AI%20need%20help%20with%3A%0A%0A" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">Contact Support</a>
            </div>
          </div>
        </header>
        {children}
        <footer className="border-t border-border/40 py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Built with ❤️ by testing19
            </p>
            <nav className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="mailto:support@example.com" className="hover:opacity-80 transition-opacity">✉ Contact Support</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
