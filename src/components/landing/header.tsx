import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-accent to-primary text-white shadow-lg">
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-sm font-bold uppercase tracking-widest text-blue-200">
          PERSONAL PREPOSTO
        </h1>
        <h2 className="text-4xl md:text-6xl font-extrabold mt-4 mb-6 leading-tight">
          Sua gestão cuidadosa de morador dedicado,<br /> com a assessoria de um especialista.
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-blue-100">
          Você se dedica ao seu condomínio, mas se sente sobrecarregado e sozinho? Nós não o substituímos, nós o potencializamos.
        </p>
        <Button asChild size="lg" className="mt-10 bg-white text-blue-700 font-bold text-lg hover:bg-gray-100 transition-transform transform hover:scale-105">
          <Link href="#investimento">
            Conheça a Solução
          </Link>
        </Button>
      </div>
    </header>
  );
}
