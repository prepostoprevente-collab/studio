import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, Clock, BarChartHorizontalBig, CircleDollarSign } from 'lucide-react';

const challenges = [
  {
    icon: <HelpCircle className="w-6 h-6 text-red-600" />,
    bgColor: "bg-red-100",
    title: "Insegurança nas Decisões",
    description: "Receio ao lidar com contratos, orçamentos ou na mediação de conflitos."
  },
  {
    icon: <Clock className="w-6 h-6 text-yellow-600" />,
    bgColor: "bg-yellow-100",
    title: "Falta de Tempo",
    description: "Dificuldade para planejar a gestão de forma estratégica, vivendo para \"apagar incêndios\"."
  },
  {
    icon: <BarChartHorizontalBig className="w-6 h-6 text-purple-600" />,
    bgColor: "bg-purple-100",
    title: "Projetos não Aprovados",
    description: "Suas boas ideias não avançam por não conseguir apresentá-las de forma clara e convincente."
  },
  {
    icon: <CircleDollarSign className="w-6 h-6 text-green-600" />,
    bgColor: "bg-green-100",
    title: "Falta de Dinheiro no Caixa",
    description: "A inadimplência é alta e falta verba para as manutenções e melhorias necessárias."
  },
];

const ChallengeCard = ({ icon, bgColor, title, description }: typeof challenges[0]) => (
  <Card className="bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col">
    <CardHeader className="p-0">
      <div className="flex items-center">
        <div className={`${bgColor} p-3 rounded-full`}>
          {icon}
        </div>
        <CardTitle className="ml-4 font-bold text-gray-800 text-lg">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="p-0 mt-4 text-gray-600 flex-grow">
      <p>{description}</p>
    </CardContent>
  </Card>
);

export default function Challenges() {
  return (
    <section id="desafios">
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-12">
        Você se identifica com estes desafios?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {challenges.map((challenge, index) => (
          <ChallengeCard key={index} {...challenge} />
        ))}
      </div>
    </section>
  );
}
