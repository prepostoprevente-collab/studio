"use server";

import { z } from "zod";
import { qualificationFormSchema } from "@/lib/schemas";
import { google } from "googleapis";

export type QualificationFormState = {
  message: string;
  success: boolean;
};

async function appendToSheet(values: z.infer<typeof qualificationFormSchema>) {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const spreadsheetId = process.env.GOOGLE_SHEET_ID;
    const range = "A1"; // Isso fará com que os dados sejam anexados à primeira tabela encontrada na aba.

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range,
      valueInputOption: "USER_ENTERED",
      resource: {
        values: [
          [
            new Date().toISOString(),
            values.managerName,
            values.contact,
            values.condoName,
            values.condoAddress,
            values.interest,
            values.investment,
          ],
        ],
      },
    });

    return { success: true, data: response.data };
  } catch (error) {
    console.error("Error appending to Google Sheet:", error);
    return { success: false, error: "Failed to save to spreadsheet." };
  }
}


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

  const sheetResult = await appendToSheet(validatedFields.data);

  if (!sheetResult.success) {
    return {
      message: "Ocorreu um erro ao salvar suas informações. Por favor, tente novamente.",
      success: false,
    };
  }

  console.log("New Qualification Form Submission:", validatedFields.data);

  return {
    message: "Formulário enviado com sucesso!",
    success: true,
  };
}
