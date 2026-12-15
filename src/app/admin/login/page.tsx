import { Suspense } from "react";
import { AuthCard } from "@/components/admin/AuthCard";
import { LoginForm } from "@/components/admin/AuthForms";

export const metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <AuthCard title="Panel de administración" subtitle="Entra con tu correo y contraseña.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
