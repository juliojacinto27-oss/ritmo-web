import { AuthCard } from "@/components/admin/AuthCard";
import { NewPasswordForm } from "@/components/admin/AuthForms";

export const metadata = { title: "Nueva contraseña" };

export default function NewPasswordPage() {
  return (
    <AuthCard title="Crea tu contraseña" subtitle="Usa al menos 8 caracteres. Guárdala en un lugar seguro.">
      <NewPasswordForm />
    </AuthCard>
  );
}
