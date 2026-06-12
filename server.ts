import express, { Request, Response } from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY) {
  ai = new GoogleGenAI({
    apiKey: API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("Aviso: GEMINI_API_KEY não encontrada no ambiente. O validador de código usará validação estática simulada.");
}

// AI Code Review Endpoint and Interactive Validator
app.post("/api/validate-code", async (req: Request, res: Response) => {
  const { code, problemDescription, contextInstructions, expectedOutputs } = req.body;

  if (!code || !problemDescription) {
    res.status(400).json({
      success: false,
      feedback: "Código ou descrição do problema não informados.",
      outputSimulated: ""
    });
    return;
  }

  // Fallback if API Key not set
  if (!ai) {
    const isCorrectSimulated = code.includes("const") || code.includes("let") || code.includes("function") || code.includes("require");
    res.json({
      success: isCorrectSimulated,
      feedback: "💡 [Modo Offline - Chave de API não configurada] O seu código foi analisado localmente de forma simples. Parece com sintaxe JavaScript válida! Configure o GEMINI_API_KEY para obter dicas profundas e correção inteligente em tempo real pelo mascote Devy.",
      outputSimulated: "Simulação offline: Código recebido e analisado."
    });
    return;
  }

  try {
    const prompt = `
      Você é o "Devy", um mascote robô super inteligente, simpático, motivador e amigável de um jogo de aprender programação estilo Duolingo.
      Sua missão é atuar como o interpretador de código, executor e revisor didático de JavaScript, Node.js e banco de dados do estudante.

      OBJETIVO DO DESAFIO:
      ${problemDescription}

      CONTEXTO ADICIONAL / INSTRUÇÕES DE VALIDAÇÃO:
      ${contextInstructions || ''}

      SAÍDA OU PADRÃO ESPERADO (DICA):
      ${expectedOutputs ? JSON.stringify(expectedOutputs) : 'Usar bom senso técnico.'}

      CÓDIGO SUBMETIDO PELO ESTUDANTE:
      \`\`\`javascript
      ${code}
      \`\`\`

      Instruções para a sua resposta:
      - Avalie se o código do estudante resolve o problema de maneira correta, flexível e segura.
      - Se o código contiver erros de sintaxe ou lógica grave que impeçam o objetivo, retorne 'success: false'.
      - Se estiver correto e resolver o enunciado, retorne 'success: true'.
      - Escreva um feedback amigável no campo 'feedback' em português. Se estiver correto, elogie-o com entusiasmo de Duolingo (ex: "Uau! Incrível!", "De primeira!", "Selo de qualidade Devy!"). Se estiver errado, NÃO dê o código corrigido de imediato. Explique didaticamente o porquê do erro, faça uma pergunta socrática ou dê uma dica valiosa para ele encontrar a solução.
      - No campo 'outputSimulated', coloque o que seria a saída típica do console (output dos console.logs ou resultados simulados de execução). Se houver erro de sintaxe, simule o erro do terminal Node.js de forma realista.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            success: {
              type: Type.BOOLEAN,
              description: "Indica se o código do estudante resolveu corretamente o problema de programação."
            },
            feedback: {
              type: Type.STRING,
              description: "Feedback motivador em português (Brasil) estilo Duolingo, amigável, incentivador, com emojis, explicando os erros didaticamente ou parabenizando o acerto de forma épica."
            },
            outputSimulated: {
              type: Type.STRING,
              description: "O output simulado que apareceria no console do terminal (ex: logs, dados retornados, erros informativos de compilação ou de runtime)."
            }
          },
          required: ["success", "feedback", "outputSimulated"]
        }
      }
    });

    const responseText = response.text;
    if (responseText) {
      const parsedResult = JSON.parse(responseText.trim());
      res.json(parsedResult);
    } else {
      throw new Error("Resposta em branco do modelo Gemini.");
    }

  } catch (error: any) {
    console.error("Erro no validador Gemini:", error);
    res.status(500).json({
      success: false,
      feedback: "⚠️ Opa! Tive um curto-circuito ao rodar o compilador inteligente Gemini. Verifique a sintaxe básica de seu código e tente testar novamente!",
      outputSimulated: `Erro interno do validador: ${error.message || error}`
    });
  }
});

// Serve frontend in dev / prod structures
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    // Vite middleware for development
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Duolingo Backend Executing] Servidor rodando em http://localhost:${PORT}`);
  });
};

startServer();
