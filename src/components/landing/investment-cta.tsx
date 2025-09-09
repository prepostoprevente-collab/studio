'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import QualificationModal from './qualification-modal';

interface InvestmentCtaProps {
  onFormSubmit: () => void;
}

export default function InvestmentCta({ onFormSubmit }: InvestmentCtaProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSuccess = () => {
    setIsModalOpen(false);
    onFormSubmit();
    const contactSection = document.getElementById('contato');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="investimento" className="mt-16 md:mt-24 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-12">
          Dê o Próximo Passo Para Uma Gestão de Sucesso
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-gray-600 mb-8">
            Cada condomínio é único. Entendemos que suas necessidades são específicas. Para receber uma proposta personalizada, preencha nosso formulário de alinhamento e agende uma conversa. Vamos descobrir juntos como podemos potencializar sua gestão.
          </p>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white font-bold py-4 px-10 rounded-lg text-xl hover:bg-blue-700 transition-transform transform hover:scale-105 h-auto"
            size="lg"
          >
            Quero Transformar Minha Gestão
          </Button>
        </div>
      </section>
      <QualificationModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        onSuccess={handleSuccess} 
      />
    </>
  );
}
