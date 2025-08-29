import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Quote Generator",
  description: "AI-powered Quote of the Day Generator with Mood Tracker",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Header Navigation */}
        <header className="flex justify-between items-center p-4 bg-gray-800 text-white">
          <h1 className="text-xl font-bold">🌟 Quote Generator</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">
              Home
            </a>
            <a href="/mood" className="hover:underline">
              Mood Tracker
            </a>
          </nav>
        </header>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="flex justify-center items-center p-6 bg-gray-900 mt-10">
          <a
            href="https://github.com/saritask/quote-generator"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white px-5 py-2 rounded-lg shadow-md hover:bg-gray-700"
          >
            ⭐ View Code on GitHub
          </a>
        </footer>
      </body>
    </html>
  );
}
