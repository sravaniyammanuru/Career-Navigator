import app from "../artifacts/api-server/src/app.ts";
import { ensureSeeded } from "../artifacts/api-server/src/seed.ts";
import { createServer } from "../artifacts/whatsnext/node_modules/vite/dist/node/index.js";
await ensureSeeded();
app.listen(35439, "127.0.0.1");
const server = await createServer({
  configFile: "../artifacts/whatsnext/vite.config.ts",
  server: {
    host: "127.0.0.1",
    port: 5173,
    proxy: { "/api": "http://127.0.0.1:35439" },
  },
});
await server.listen();
server.printUrls();
