import Link from "next/link";
import { EqBars } from "@/components/site/EqBars";
import { Logo } from "@/components/site/Logo";

export default function NotFound() {
  return (
    <main className="on-dark grid min-h-dvh place-items-center bg-tinta px-6 text-center">
      <div>
        <Link href="/">
          <Logo />
        </Link>
        <EqBars className="mx-auto mt-12 flex h-20 w-24" bars={[0.2, 0.2, 0.2, 0.2, 0.2]} />
        <h1 className="mt-6 text-4xl font-bold text-white">Esta página perdió el ritmo</h1>
        <p className="mt-3 text-niebla">No encontramos lo que buscabas.</p>
        <Link href="/" className="btn-primary mt-8">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
