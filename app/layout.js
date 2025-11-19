export const metadata = {
  title: "WordSearch | Play Free Word Search Puzzles",
  description: "Discover and play beautiful word search puzzles online. Fresh categories, daily puzzles, and instant play.",
  metadataBase: new URL("https://agentic-4986ec90.vercel.app"),
  openGraph: {
    title: "WordSearch ? Free Online Puzzles",
    description: "Play delightful word search puzzles across animals, food, geography, and more.",
    url: "https://agentic-4986ec90.vercel.app",
    siteName: "WordSearch",
    type: "website"
  },
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body>
        {children}
      </body>
    </html>
  );
}
