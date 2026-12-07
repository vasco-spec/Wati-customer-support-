import { Client } from "../node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js";
import { StdioClientTransport } from "../node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js";
import fs from "node:fs";
const [target, textFile] = process.argv.slice(2);
const t = new StdioClientTransport({ command: "node", args: [new URL("../dist/index.js", import.meta.url).pathname],
  env: { ...process.env, NODE_USE_ENV_PROXY: "1", WATI_API_TOKEN: "proxy-injected", WATI_API_HOST: "https://eu-api.wati.io" }, stderr: "ignore" });
const c = new Client({ name: "live", version: "1" });
await c.connect(t);
const r = await c.callTool({ name: "support_reply", arguments: { target, text: fs.readFileSync(textFile, "utf8").trim(), confirm: true } });
console.log("isError=" + !!r.isError + "\n" + r.content[0].text);
await c.close();
