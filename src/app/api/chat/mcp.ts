// src/app/api/chat/mcp.ts
import { experimental_createMCPClient } from "@ai-sdk/mcp";

export const getMCPTools = async () => {
  // ADDED: Create HTTP client to connect to MCP server
  const httpClient = await experimental_createMCPClient({
    transport: {
      type: "http",
      url: process.env.MCP_URL!,
    },
  });

  // ADDED: Fetch available tools from the MCP server
  const tools = await httpClient.tools();

  return tools;
};
