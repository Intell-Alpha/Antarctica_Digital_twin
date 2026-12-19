import { z } from "zod";

export const StationIdEnum = z.enum(["BHARATI", "MAITRI"], {
  error: "Station ID must be either 'BHARATI' or 'MAITRI'",
});

export const simulationPayloadSchema = z.preprocess((data: any) => {
  if (data && typeof data === "object") {
    // Gracefully accept 'station' as an alias for 'stationId'
    if (!data.stationId && data.station) {
      return { ...data, stationId: data.station };
    }
  }
  return data;
}, z.object({
  stationId: z
    .string({
      error: (iss) =>
        iss.input === undefined
          ? "stationId is required"
          : "stationId must be a string",
    })
    .transform((val) => val.toUpperCase())
    .pipe(StationIdEnum),
  scenarioId: z
    .string({
      error: (iss) =>
        iss.input === undefined
          ? "scenarioId is required"
          : "scenarioId must be a string",
    })
    .trim()
    .min(1, "scenarioId cannot be empty"),
  parameters: z
    .record(z.string(), z.any())
    .optional()
    .default({}),
}));

export type SimulationPayload = z.infer<typeof simulationPayloadSchema>;
export const simulationSchema = simulationPayloadSchema;
