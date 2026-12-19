import { z } from "zod";

export const commanderPayloadSchema = z.preprocess((data: any) => {
  if (data && typeof data === "object") {
    // Gracefully accept 'stationId' as an alias for 'station'
    if (!data.station && data.stationId) {
      return { ...data, station: data.stationId };
    }
  }
  return data;
}, z.object({
  query: z
    .string({
      error: (iss) =>
        iss.input === undefined ? "query is required" : "query must be a string",
    })
    .trim()
    .min(1, "query cannot be empty"),
  station: z
    .string({
      error: "station must be a string",
    })
    .transform((val) => val.toUpperCase())
    .pipe(
      z.enum(["BHARATI", "MAITRI"], {
        error: "station must be either 'BHARATI' or 'MAITRI'",
      })
    )
    .optional()
    .default("BHARATI"),
}));

export type CommanderPayload = z.infer<typeof commanderPayloadSchema>;
export const commanderSchema = commanderPayloadSchema;
