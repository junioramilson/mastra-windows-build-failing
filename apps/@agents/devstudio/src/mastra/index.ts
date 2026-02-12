import "dotenv/config";
import { Mastra } from "@mastra/core";
import { LogLevel, PinoLogger } from "@mastra/loggers";

export const mastra = new Mastra({
  agents: {},
  workflows: {},
  logger: new PinoLogger({
    level: process.env.LOG_LEVEL as LogLevel || "info",
  }),
  server: {
    bodySizeLimit: 1024 * 1024,
    cors: {
      origin: "*",
      allowHeaders: ["Content-Type", "Authorization"],
      allowMethods: ["GET", "POST", "OPTIONS"],
    },
  },
  bundler: {
    externals: [
      "hono",
      "pino",
      "newrelic",
      "@aws-sdk/client-dynamodb",
      "@aws-sdk/lib-dynamodb",
    ],
  },
});

