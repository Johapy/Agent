import OpenAI from "openai";
import dotenv from "dotenv";
import { toolsDefinition, executeTool } from "./tools.js";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com"
});

const MAX_STEPS = 6;

async function runAgent(objective) {

  let messages = [
    {
      role: "system",
      content: `
Eres un agente desarrollador profesional.
Debes cumplir el objetivo paso a paso.
Usa herramientas cuando sea necesario.
Cuando el objetivo esté completo, responde con el resultado final.
`
    },
    {
      role: "user",
      content: objective
    }
  ];

  for (let step = 0; step < MAX_STEPS; step++) {

    console.log(`\n--- Step ${step + 1} ---`);

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages,
      tools: toolsDefinition,
      tool_choice: "auto",
      temperature: 0.2
    });

    const message = response.choices[0].message;

    // Si no hay tool call → terminó
    if (!message.tool_calls) {
      console.log("FINAL OUTPUT:\n", message.content);
      return;
    }

    // Agregamos mensaje del modelo
    messages.push(message);

    for (const toolCall of message.tool_calls) {

      const toolName = toolCall.function.name;
      const args = JSON.parse(toolCall.function.arguments);

      console.log("Tool solicitada:", toolName);
      console.log("Argumentos:", args);

      try {
        const result = await executeTool(toolName, args);

        messages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: result
        });

      } catch (error) {

        messages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: "Error: " + error.message
        });
      }
    }
  }

  console.log("Se alcanzó el máximo de pasos sin finalizar.");
}

runAgent("lee el archivo readme.md");
