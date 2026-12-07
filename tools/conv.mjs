import { Client } from "../node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js";
import { StdioClientTransport } from "../node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js";
const t = new StdioClientTransport({ command: "node", args: [new URL("../dist/index.js", import.meta.url).pathname],
  env: { ...process.env, NODE_USE_ENV_PROXY: "1", WATI_API_TOKEN: "proxy-injected", WATI_API_HOST: "https://eu-api.wati.io", WATI_READ_ONLY: "true" }, stderr: "ignore" });
const c = new Client({ name: "live", version: "1" });
await c.connect(t);
for (const id of process.argv.slice(3)) {
  const g = await c.callTool({ name: "support_get_conversation", arguments: { target: id, page_size: Number(process.argv[2]) } });
  console.log(`\n##### ${id}\n` + g.content[0].text);
}
await c.close();
