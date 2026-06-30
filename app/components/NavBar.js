"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function NavBar() {
  return (
    <nav className="bg-gradient-to-r from-primary to-secondary shadow-lg sticky top-0 z-50 font-menu">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <BookOpen className="text-white w-7 h-7 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          <span className="font-title text-2xl font-bold text-white">
            BOOKSTORE
          </span>
        </Link>

        <ul className="flex gap-8">
          <li>
            <Link
              href="/"
              className="text-white/90 hover:text-white hover:scale-110 inline-block transition-all duration-200"
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              href="/catalogue"
              className="text-white/90 hover:text-white hover:scale-110 inline-block transition-all duration-200"
            >
              Catalogue
            </Link>
          </li>
          <li>
            <Link
              href="/abonnement"
              className="text-white/90 hover:text-white hover:scale-110 inline-block transition-all duration-200"
            >
              Abonnement
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}