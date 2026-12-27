import app from "./app";
import { logger } from "./lib/logger";
import { ensureSeeded } from "./seed";

const rawPort = process.env["PORT"] || "8080";
const port = Number(rawPort);

// Ensure database is seeded before starting the server
ensureSeeded().then(() => {
  app.listen(port, (err) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }
    logger.info({ port }, "Server listening");
  });
});
