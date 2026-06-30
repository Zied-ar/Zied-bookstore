import Link from "next/link";
import BoutonNewsLetter from "./BoutonNewsLetter";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-secondary/30 to-gray-900 text-white py-8 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 px-6">
        <p className="font-menu text-lg">BOOKSTORE © 2025</p>

        <ul className="flex gap-6 font-body">
          <li>
            <Link
              href="/"
              className="hover:text-primary hover:scale-110 inline-block transition-all duration-200"
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              href="/catalogue"
              className="hover:text-primary hover:scale-110 inline-block transition-all duration-200"
            >
              Catalogue
            </Link>
          </li>
          <li>
            <Link
              href="/ajouter"
              className="hover:text-primary hover:scale-110 inline-block transition-all duration-200"
            >
              Ajouter
            </Link>
          </li>
          <li>
            <Link
              href="/abonnement"
              className="hover:text-primary hover:scale-110 inline-block transition-all duration-200"
            >
              Abonnement
            </Link>
          </li>
        </ul>

        <BoutonNewsLetter />
      </div>
    </footer>
  );
}