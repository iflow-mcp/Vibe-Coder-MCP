#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

// Create a simple MCP server for testing
const server = new Server(
  {
    name: "vibe-coder-mcp",
    version: "0.3.5",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Add a simple test tool
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "test-tool",
        description: "A simple test tool",
        inputSchema: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Test message"
            }
          }
        }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  
  if (name === "test-tool") {
    return {
      content: [
        {
          type: "text",
          text: `Test tool called with message: ${args?.message || "no message"}`
        }
      ]
    };
  }
  
  throw new Error(`Unknown tool: ${name}`);
});

// Connect to stdio transport
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
