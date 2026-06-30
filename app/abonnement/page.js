import AbonnementForm from "../components/AbonnementForm";

export default function AbonnementPage() {
  return (
    <div className="py-10 px-6">
      <h1 className="font-title text-primary text-4xl text-center mb-8">
        Abonnement à la newsletter
      </h1>
      <AbonnementForm />
    </div>
  );
}