"use client";

import { useRouter } from "next/navigation";

export default function BoutonNewsLetter() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/abonnement")}
      className="bg-gradient-to-r from-secondary to-primary text-white font-menu px-5 py-2 rounded-md hover:scale-105 hover:shadow-lg transition-all duration-200"
    >
      S'abonner à la newsletter
    </button>
  );
}