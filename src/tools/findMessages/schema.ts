import { z } from "zod";

export const findMessagesSchema = z.object({
  instanceName: z.string().describe("Name of the Evolution API instance"),
  where: z
    .object({
      key: z
        .object({
          id: z.string().optional().describe("Filter by specific message ID"),
          remoteJid: z
            .string()
            .optional()
            .describe("Filter by chat JID (e.g. 5511999999999@s.whatsapp.net or group@g.us)"),
          fromMe: z
            .boolean()
            .optional()
            .describe("Filter by whether the message was sent by the instance owner"),
        })
        .optional()
        .describe("Filter by message key properties"),
      messageTimestamp: z
        .object({
          gte: z
            .number()
            .optional()
            .describe("Start Unix timestamp in seconds (inclusive)"),
          lte: z
            .number()
            .optional()
            .describe("End Unix timestamp in seconds (inclusive)"),
        })
        .optional()
        .describe("Filter by message timestamp range"),
    })
    .optional()
    .describe("Filter criteria for messages"),
  page: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("Page number for paginated results"),
  offset: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("Number of messages per page"),
});

export type FindMessagesSchema = z.infer<typeof findMessagesSchema>;
