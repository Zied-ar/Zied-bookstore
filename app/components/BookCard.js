import Image from "next/image";
import Link from "next/link";

export default function BookCard({ book }) {
  return (
    <Link
      href={`/catalogue/${book.id}`}
      className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 border-2 border-transparent hover:border-primary/30"
    >
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={book.image}
          alt={book.titre}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-4">
        <h3 className="font-title text-lg text-primary mb-1 line-clamp-1">
          {book.titre}
        </h3>
        <p className="font-body text-sm text-gray-500 mb-1">{book.auteur}</p>
        <span className="inline-block bg-secondary/10 text-secondary text-xs font-menu px-2 py-1 rounded-full mb-2">
          {book.genre}
        </span>
        <p className="font-menu font-semibold text-gray-800">
          {book.prix.toFixed(2)} TND
        </p>
      </div>
    </Link>
  );
}