import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "1. Raio-X de Gestão",
    description: "Analisamos a saúde atual do seu condomínio e identificamos os pontos críticos que precisam de atenção imediata."
  },
  {
    title: "2. Encontro Estratégico Mensal",
    description: "Uma reunião online de 1 hora para definirmos prioridades, acompanharmos resultados e tirarmos suas dúvidas complexas."
  },
  {
    title: "3. Canal de Suporte Rápido",
    description: "Seu canal direto (e-mail/plataforma) para obter orientação no dia a dia, com respostas em até 24h úteis."
  },
  {
    title: "4. Metodologia de Gestão 10X",
    description: "Acesso ao nosso processo exclusivo e à MATRIZ de priorização para uma evolução contínua da gestão."
  }
];

export default function Solution() {
  return (
    <section id="solucao" className="mt-16 md:mt-24 bg-white rounded-xl shadow-lg p-8 md:p-12 border border-gray-200">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-800">A Solução: Plano Suporte PERSONAL PREPOSTO</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-4xl mx-auto">
          Tenha a expertise de um consultor especialista ao seu lado, com um investimento que cabe no orçamento do seu condomínio. É a sua gestão, com a nossa chancela profissional.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
        {features.map((feature, index) => (
          <Card key={index} className="p-6 bg-gray-50 rounded-lg border border-gray-200 shadow-none">
            <CardHeader className="p-0">
              <CardTitle className="font-bold text-blue-700">{feature.title}</CardTitle>
            </CardHeader>
            <CardDescription className="text-sm text-gray-600 mt-2">
              {feature.description}
            </CardDescription>
          </Card>
        ))}
      </div>
    </section>
  );
}
