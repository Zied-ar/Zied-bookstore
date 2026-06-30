"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const FICHIERS_AUTORISES = ["image/jpeg", "image/jpg"];

const schema = yup.object({
  nom: yup
    .string()
    .min(5, "Le nom doit contenir au moins 5 caractères")
    .required("Le nom est obligatoire"),
  email: yup
    .string()
    .email("Email invalide")
    .required("L'email est obligatoire"),
  confirmationEmail: yup
    .string()
    .oneOf([yup.ref("email")], "Les emails ne correspondent pas")
    .required("La confirmation de l'email est obligatoire"),
  telephone: yup
    .string()
    .matches(/^[0-9]{8}$/, "Le téléphone doit contenir 8 chiffres")
    .required("Le téléphone est obligatoire"),
  photo: yup
    .mixed()
    .required("La photo est obligatoire")
    .test("type", "Le fichier doit être au format jpg ou jpeg", (value) => {
      if (!value || value.length === 0) return false;
      return FICHIERS_AUTORISES.includes(value[0]?.type);
    }),
  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions générales"),
});

export default function AbonnementForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert("Abonnement confirmé avec succès !");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white shadow-md rounded-lg p-6 flex flex-col gap-4 max-w-md mx-auto"
    >
      <div>
        <label className="font-menu block mb-1">Nom</label>
        <input
          {...register("nom")}
          type="text"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.nom && (
          <p className="text-red-500 text-sm mt-1">{errors.nom.message}</p>
        )}
      </div>

      <div>
        <label className="font-menu block mb-1">Email</label>
        <input
          {...register("email")}
          type="email"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="font-menu block mb-1">Confirmation de l'email</label>
        <input
          {...register("confirmationEmail")}
          type="email"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.confirmationEmail && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmationEmail.message}
          </p>
        )}
      </div>

      <div>
        <label className="font-menu block mb-1">Téléphone</label>
        <input
          {...register("telephone")}
          type="tel"
          placeholder="8 chiffres"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.telephone && (
          <p className="text-red-500 text-sm mt-1">
            {errors.telephone.message}
          </p>
        )}
      </div>

      <div>
        <label className="font-menu block mb-1">Photo (jpg ou jpeg)</label>
        <input
          {...register("photo")}
          type="file"
          accept=".jpg,.jpeg"
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.photo && (
          <p className="text-red-500 text-sm mt-1">{errors.photo.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          {...register("conditions")}
          type="checkbox"
          className="w-4 h-4"
        />
        <label className="font-body text-sm">
          J'accepte les conditions générales
        </label>
      </div>
      {errors.conditions && (
        <p className="text-red-500 text-sm">{errors.conditions.message}</p>
      )}

      <button
        type="submit"
        className="bg-primary text-white font-menu py-2 rounded-md hover:opacity-90 transition-opacity"
      >
        S'abonner
      </button>
    </form>
  );
}