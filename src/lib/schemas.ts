import { z } from "zod";

export const qualificationFormSchema = z.object({
  managerName: z.string().min(1, "Nome do Síndico(a) é obrigatório"),
  contact: z.string().min(1, "Contato é obrigatório"),
  condoName: z.string().min(1, "Nome do Condomínio é obrigatório"),
  condoAddress: z.string().min(1, "Endereço do Condomínio é obrigatório"),
  interest: z.enum(["sim", "nao"], {
    required_error: "Por favor, selecione uma opção.",
  }),
  investment: z.string({
    required_error: "Por favor, selecione uma faixa de valor.",
  }),
});
