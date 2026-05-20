import { app } from "./src/app.js";
import { env } from "./src/config/env.js";
import { logger } from "./src/utils/logger.js";

app.listen(env.port, () => {
  logger.info(`Server running on port ${env.port}`);
});
