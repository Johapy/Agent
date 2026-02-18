import fs from "fs/promises";
import path from "path";

const WORKSPACE_DIR = path.resolve("./workspace");

// Validación básica de sandbox
function validatePath(filePath) {
  const resolvedPath = path.resolve(WORKSPACE_DIR, filePath);
  if (!resolvedPath.startsWith(WORKSPACE_DIR)) {
    throw new Error("Ruta fuera del workspace permitida");
  }
  return resolvedPath;
}

export const toolsDefinition = [
  {
    type: "function",
    function: {
      name: "write_file",
      description: "Crear o sobrescribir archivo dentro del workspace",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string" },
          content: { type: "string" }
        },
        required: ["path", "content"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "read_file",
      description: "Leer archivo del workspace",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string" }
        },
        required: ["path"]
      }
    }
  }
];

// Executor real de tools
export async function executeTool(name, args) {

  switch (name) {

    case "write_file": {
      const safePath = validatePath(args.path);
      await fs.writeFile(safePath, args.content);
      return "Archivo creado correctamente";
    }

    case "read_file": {
      const safePath = validatePath(args.path);
      const content = await fs.readFile(safePath, "utf-8");
      return content;
    }

    default:
      throw new Error("Tool no reconocida");
  }
}
