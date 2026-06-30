"use client";

import { useState, useMemo } from "react";
import BookList from "../components/BookList";
import { books, getGenres, getAuteurs } from "../../data/books";

export default function CataloguePage() {
  const [recherche, setRecherche] = useState("");
  const [genreSelectionne, setGenreSelectionne] = useState("");
  const [auteurSelectionne, setAuteurSelectionne] = useState("");

  const genres = getGenres();
  const auteurs = getAuteurs();

  const livresFiltres = useMemo(() => {
    return books.filter((book) => {
      const matchTitre = book.titre
        .toLowerCase()
        .includes(recherche.toLowerCase());
      const matchGenre = genreSelectionne
        ? book.genre === genreSelectionne
        : true;
      const matchAuteur = auteurSelectionne
        ? book.auteur === auteurSelectionne
        : true;

      return matchTitre && matchGenre && matchAuteur;
    });
  }, [recherche, genreSelectionne, auteurSelectionne]);

  const resetFiltres = () => {
    setRecherche("");
    setGenreSelectionne("");
    setAuteurSelectionne("");
  };

  return (
    <div className="py-10">
      <h1 className="font-title bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-4xl text-center mb-8">
  Catalogue
</h1>

      {/* Barre de recherche et filtres */}
      <div className="max-w-4xl mx-auto px-6 mb-8 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="flex-1 border rounded-md px-3 py-2 font-body focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <select
          value={genreSelectionne}
          onChange={(e) => setGenreSelectionne(e.target.value)}
          className="border rounded-md px-3 py-2 font-menu focus:outline-none focus:ring-2 focus:ring-secondary"
        >
          <option value="">Tous les genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>

        <select
          value={auteurSelectionne}
          onChange={(e) => setAuteurSelectionne(e.target.value)}
          className="border rounded-md px-3 py-2 font-menu focus:outline-none focus:ring-2 focus:ring-secondary"
        >
          <option value="">Tous les auteurs</option>
          {auteurs.map((auteur) => (
            <option key={auteur} value={auteur}>
              {auteur}
            </option>
          ))}
        </select>

        {(recherche || genreSelectionne || auteurSelectionne) && (
          <button
  onClick={resetFiltres}
  className="bg-gray-200 text-gray-700 font-menu px-4 py-2 rounded-md hover:bg-primary hover:text-white hover:scale-105 transition-all duration-200"
>
  Réinitialiser
</button>
        )}
      </div>

      <BookList books={livresFiltres} />
    </div>
  );
}