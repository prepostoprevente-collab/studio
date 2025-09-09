"use server";

import { z } from "zod";
import { qualificationFormSchema } from "@/lib/schemas";

export type QualificationFormState = {
  message: string;
  success: boolean;
};

export async function submitQualificationForm(
  data: z.infer<typeof qualificationFormSchema>
): Promise<QualificationFormState> {
  const validatedFields = qualificationFormSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      message: "Formulário inválido. Por favor, verifique os campos.",
      success: false,
    };
  }

  // Here you would typically send the data to a CRM, email service, or database.
  // For this example, we'll just log it to the server console.
  console.log("New Qualification Form Submission:", validatedFields.data);

  return {
    message: "Formulário enviado com sucesso!",
    success: true,
  };
}
