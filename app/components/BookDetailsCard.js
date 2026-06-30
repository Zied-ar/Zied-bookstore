"use client";

import Image from "next/image";

export default function BookDetailsCard({ book }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden max-w-2xl mx-auto md:flex hover:shadow-2xl transition-shadow duration-300">
      <div className="relative w-full md:w-80 h-96 md:h-auto overflow-hidden">
        <Image
          src={book.image}
          alt={book.titre}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6 flex flex-col gap-3 bg-gradient-to-br from-white to-primary/5">
        <h1 className="font-title text-primary text-3xl">{book.titre}</h1>
        <p className="font-menu text-gray-600">{book.auteur}</p>
        <span className="inline-block w-fit bg-gradient-to-r from-secondary to-primary text-white text-sm font-menu px-3 py-1 rounded-full hover:scale-105 transition-transform duration-200">
          {book.genre}
        </span>
        <p className="font-body text-gray-700">{book.résumé}</p>
        <p className="font-menu text-2xl font-semibold text-primary mt-2">
          {book.prix.toFixed(2)} TND
        </p>
      </div>
    </div>
  );
}