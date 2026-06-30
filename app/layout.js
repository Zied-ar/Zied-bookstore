import { Inter, Open_Sans, Lora } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import BookCarousel from "./components/BookCarousel";
import { books } from "../data/books";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata = {
  title: "BOOKSTORE – Votre bibliothèque en ligne",
  description:
    "Découvrez, commandez et explorez des milliers de livres dans tous les genres.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${openSans.variable} ${lora.variable} font-body antialiased flex flex-col min-h-screen`}
      >
        <NavBar />
        <main className="flex-1">{children}</main>
        <div className="py-8 px-6">
          <BookCarousel books={books} />
        </div>
        <Footer />
      </body>
    </html>
  );
}