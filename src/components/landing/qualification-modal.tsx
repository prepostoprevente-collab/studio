'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { submitQualificationForm } from '@/app/actions';
import { qualificationFormSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

interface QualificationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export default function QualificationModal({ open, onOpenChange, onSuccess }: QualificationModalProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof qualificationFormSchema>>({
    resolver: zodResolver(qualificationFormSchema),
    defaultValues: {
      managerName: '',
      contact: '',
      condoName: '',
      condoAddress: '',
    },
  });

  function onSubmit(values: z.infer<typeof qualificationFormSchema>) {
    startTransition(async () => {
      const result = await submitQualificationForm(values);
      if (result.success) {
        toast({
          title: "Sucesso!",
          description: "Recebemos suas informações. Em breve, um de nossos especialistas entrará em contato.",
        });
        onSuccess();
      } else {
        toast({
          title: "Erro",
          description: result.message,
          variant: 'destructive',
        });
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-8">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800">Passo 1 de 2: Qualificação</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="managerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Síndico(a)</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contato (WhatsApp/E-mail)</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu melhor contato" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="condoName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome do Condomínio</FormLabel>
                    <FormControl>
                      <Input placeholder="Nome do seu condomínio" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="condoAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Endereço do Condomínio</FormLabel>
                    <FormControl>
                      <Input placeholder="Endereço completo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-6">
              <p className="font-semibold text-gray-800">Para garantir o alinhamento, por favor, responda:</p>
              <FormField
                control={form.control}
                name="interest"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>1. Você acredita que a assessoria de um especialista pode agregar valor à sua gestão?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0 p-3 border border-gray-300 rounded-md hover:bg-gray-50">
                          <FormControl>
                            <RadioGroupItem value="sim" />
                          </FormControl>
                          <FormLabel className="font-normal text-gray-700">
                            Sim, acredito que a parceria trará melhores resultados.
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0 p-3 border border-gray-300 rounded-md hover:bg-gray-50">
                          <FormControl>
                            <RadioGroupItem value="nao" />
                          </FormControl>
                          <FormLabel className="font-normal text-gray-700">
                            Não, prefiro continuar gerenciando sem auxílio externo.
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="investment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>2. Qual valor mensal você acredita que seria um investimento justo para este tipo de assessoria?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma faixa de valor" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ate_1000">Até R$ 1.000</SelectItem>
                        <SelectItem value="1000_1500">De R$ 1.000 a R$ 1.500</SelectItem>
                        <SelectItem value="acima_1500">Acima de R$ 1.500</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="text-right">
              <Button type="submit" disabled={isPending} className="w-full md:w-auto bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 h-auto py-3 px-8">
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Enviar e Agendar Conversa
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
