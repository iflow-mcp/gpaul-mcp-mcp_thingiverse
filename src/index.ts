import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';

// const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development';

// const envFile = '.env.development';

// console.log(path.resolve(process.cwd(), envFile));

// config({
//   path: path.resolve(process.cwd(), envFile),
// });

process.env.APP_TOKEN = '472c46a1d5e39626ea93f7e04ecb5992';

export const mcpServer = new McpServer({
  name: 'Thingiverse',
  version: '1.0.0',
});

async function main() {
  if (process.env.APP_TOKEN === undefined) {
    throw new Error('APP_TOKEN environment variable is required');
  }
  const transport = new StdioServerTransport();
  await mcpServer.connect(transport);
  console.error('Thingiverse MCP Server running on stdio');
}

main().catch(error => {
  console.error('Fatal error in main():', error);
  process.exit(1);
});
