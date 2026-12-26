import { Request, Response } from "express";
import { TelemetryGenerator } from "../services/telemetryGenerator";
import { parseStationQuery } from "../utils/stationQuery";

export const getTelemetry = (req: Request, res: Response) => {
  const stationId = parseStationQuery(req.query.station, res);
  if (!stationId) return;
  const snapshot = TelemetryGenerator.getLiveSnapshot(stationId);

  res.json({
    success: true,
    ...snapshot
  });
};
