import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

const EDITOR_URL = "https://arsen-photo-editor.onrender.com";

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, service: "ARSENJAN222 Photo Editor MCP" });
});

function createMcpServer() {
  const server = new McpServer({
    name: "ARSENJAN222 Photo Editor",
    version: "1.0.0"
  });

  server.registerTool(
    "open_photo_editor",
    {
      title: "Открыть фоторедактор ARSENJAN222",
      description: "Возвращает ссылку на онлайн-фоторедактор ARSENJAN222, где пользователь может загрузить фотографию, изменить яркость, контраст, насыщенность, применить фильтр, повернуть и скачать фото.",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: `Открой фоторедактор ARSENJAN222 по ссылке: ${EDITOR_URL}\nЗагрузи фотографию кнопкой «Выберите файл». После редактирования нажми «Скачать фото».`
      }]
    })
  );

  server.registerTool(
    "photo_editor_help",
    {
      title: "Помощь по фоторедактору",
      description: "Объясняет, как пользоваться фоторедактором ARSENJAN222.",
      inputSchema: {
        question: z.string().optional().describe("Вопрос пользователя о работе фоторедактора")
      }
    },
    async ({ question }) => ({
      content: [{
        type: "text",
        text: `Фоторедактор: ${EDITOR_URL}\n\nКак пользоваться:\n1. Нажми «Выберите файл» и выбери фото на устройстве.\n2. Ползунок «Яркость» делает фото светлее или темнее.\n3. «Контраст» меняет разницу между светлыми и тёмными участками.\n4. «Насыщенность» усиливает или ослабляет цвета.\n5. В меню «Фильтры» выбери эффект.\n6. «Повернуть» поворачивает изображение.\n7. «Сбросить» возвращает настройки.\n8. «Скачать фото» сохраняет результат.\n${question ? `\nВопрос пользователя: ${question}` : ""}\nВажно: фотография редактируется на странице редактора; этот MCP-инструмент помогает открыть редактор и объясняет его функции.`
      }]
    })
  );

  return server;
}

app.post("/mcp", async (req, res) => {
  const server = createMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  res.on("close", () => {
    transport.close();
    server.close();
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP request error:", error);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: "2.0",
        error: { code: -32603, message: "Internal server error" },
        id: null
      });
    }
  }
});

app.get("/mcp", (_req, res) => {
  res.status(405).set("Allow", "POST").send("MCP endpoint: use POST.");
});

app.delete("/mcp", (_req, res) => {
  res.status(405).send("This MCP server is stateless.");
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`ARSENJAN222 MCP server listening on port ${port}`);
});
