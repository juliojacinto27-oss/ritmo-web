import { AuthCard } from "@/components/admin/AuthCard";
import { RecoverForm } from "@/components/admin/AuthForms";

export const metadata = { title: "Recuperar contraseña" };

export default function RecoverPage() {
  return (
    <AuthCard title="Recuperar contraseña" subtitle="Te enviaremos un enlace a tu correo para crear una nueva.">
      <RecoverForm />
    </AuthCard>
  );
}
