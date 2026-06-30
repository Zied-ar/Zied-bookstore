import Link from "next/link";

export default function Home() {
  return (
    <section className="py-16 px-6 text-center bg-gradient-to-b from-primary/10 via-white to-secondary/10">
      <h1 className="font-title text-4xl md:text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
        Bienvenue sur BOOKSTORE
      </h1>
      <p className="font-body text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        Découvrez, commandez et explorez des milliers de livres dans tous les genres.
      </p>

      <div className="flex gap-4 justify-center mb-12">
        <Link
          href="/catalogue"
          className="bg-primary text-white font-menu px-6 py-3 rounded-md hover:scale-105 hover:shadow-xl transition-all duration-200"
        >
          Voir le catalogue
        </Link>
        <Link
          href="/abonnement"
          className="bg-secondary text-white font-menu px-6 py-3 rounded-md hover:scale-105 hover:shadow-xl transition-all duration-200"
        >
          S'abonner
        </Link>
      </div>

      <h2 className="font-title text-2xl text-secondary mb-6">
        Nos livres vedettes
      </h2>
    </section>
  );
}