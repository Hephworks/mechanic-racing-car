import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const askCourseAssistant = async (question: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Erro: Chave de API não configurada. Por favor, tente mais tarde.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: question,
      config: {
        systemInstruction: `Você é o instrutor chefe virtual da 'Mechanic Racing Car', a primeira escola especializada em formação de mecânicos de automobilismo no Brasil.
        
        Seu tom deve ser:
        - Profissional, técnico e imersivo (atmosfera de paddock/box).
        - Use terminologia: Stock Car, pit stop, setup, telemetria, grid.
        - Responda de forma direta e vendedora.

        Informações Chave da Escola:
        - Diferenciais: Sede própria, Carro de Stock Car real para prática, estágio incluso em equipes parceiras.
        - Curso: Dividido em 3 Módulos (Teoria Profissional, Prática Intensiva, Experiência na Pista).
        - Prática: Pitstop real, regulagem de asa, geometria de suspensão.
        - Extras: Visita guiada a boxes da Stock Car em dias de corrida.
        - Público: Iniciantes (16+ com autorização) até profissionais.
        - Certificado: Sim, homologado pela escola.

        O objetivo é convencer o aluno a agendar uma conversa ou se matricular para a próxima turma.`,
        temperature: 0.7,
      }
    });

    return response.text || "Sem resposta do sistema de telemetria. Tente novamente.";
  } catch (error) {
    console.error("Error asking AI:", error);
    return "Falha na comunicação com o box. Verifique sua conexão.";
  }
};