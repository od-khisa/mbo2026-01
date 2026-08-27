const { McpServer } = require("@modelcontextprotocol/server");
const { serveStdio } = require("@modelcontextprotocol/server/stdio");
const z = require("zod");

const weatherHandler = require("./handlers/weather");

function createServer() {
  const server = new McpServer({
    name: "weather-mcp",
    version: "1.0.0",
  });

  server.registerTool(
    "get_weather",
    {
      title: "Get Weather",
      description: "指定した場所の天気を取得します",
      inputSchema: z.object({
        location: z
          .string()
          .describe("天気を取得する場所。例: Tokyo"),
      }),
    },
    async ({ location }) => {
      try {
        const weather = await weatherHandler.handleWeather(location);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(weather),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: error.message,
            },
          ],
          isError: true,
        };
      }
    }
  );

  return server;
}

void serveStdio(createServer);

console.error("Weather MCP Server running on stdio");
