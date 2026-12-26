import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Menciones",
  description: "Guías y directorios del sector que Altotráfico referencia.",
  alternates: { canonical: "/menciones" },
};

// Los enlaces que se dan a cambio de una mención van con rel="sponsored": es lo
// que pide Google para no tratarlos como intercambio de enlaces.
const mentions = [
  {
    name: "Zero Azul",
    href: "https://zeroazul.com",
    detail: "Publica la guía «Mejores agencias de inteligencia artificial en Colombia».",
  },
];

export default function MencionesPage() {
  return (
    <main className="pt-20 min-h-screen">
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-block text-sm text-gray-400 hover:text-primary transition-colors mb-8">
            ← Volver al inicio
          </Link>
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-primary mb-6 leading-tight">
            Menciones
          </h1>
          <p className="text-gray-600 leading-relaxed mb-10">
            Guías y directorios del sector. Los enlaces de esta página son patrocinados.
          </p>
          <ul className="space-y-6">
            {mentions.map((m) => (
              <li key={m.href}>
                <a href={m.href} target="_blank" rel="sponsored noopener" className="text-lg font-medium text-secondary hover:underline">
                  {m.name}
                </a>
                <p className="text-gray-600 leading-relaxed">{m.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}
