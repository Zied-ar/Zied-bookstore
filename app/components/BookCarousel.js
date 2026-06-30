"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function BookCarousel({ books }) {
  const featured = books.slice(0, 4);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featured.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % featured.length);
  };

  if (!featured.length) return null;

  const book = featured[index];

  return (
    <div className="relative max-w-2xl mx-auto bg-gradient-to-br from-white to-secondary/5 rounded-lg shadow-lg overflow-hidden border border-secondary/10">
      <div className="relative w-full h-80 overflow-hidden">
        <Image
          src={book.image}
          alt={book.titre}
          fill
          className="object-cover transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="p-4 text-center">
        <h3 className="font-title text-xl text-primary">{book.titre}</h3>
        <p className="font-body text-gray-500">{book.auteur}</p>
      </div>

      <button
        onClick={goPrev}
        className="absolute left-3 top-1/3 bg-white/90 rounded-full p-2 hover:bg-primary hover:scale-110 transition-all duration-200 group"
      >
        <ChevronLeft className="text-primary group-hover:text-white" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-3 top-1/3 bg-white/90 rounded-full p-2 hover:bg-primary hover:scale-110 transition-all duration-200 group"
      >
        <ChevronRight className="text-primary group-hover:text-white" />
      </button>

      <div className="flex justify-center gap-2 pb-3">
        {featured.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === index ? "bg-primary w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}