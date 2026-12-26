import { Response } from "express";
import { StationId } from "../store/digitalTwinStore";

const VALID_STATIONS: ReadonlySet<string> = new Set<StationId>(["BHARATI", "MAITRI"]);

/**
 * Validates and normalizes the optional `?station=` query parameter.
 * Writes a 400 JSON error response and returns null when invalid.
 */
export function parseStationQuery(
  raw: unknown,
  res: Response,
  defaultStation: StationId = "BHARATI"
): StationId | null {
  if (raw === undefined || raw === "") {
    return defaultStation;
  }

  if (typeof raw !== "string") {
    res.status(400).json({
      success: false,
      error: "Invalid station query parameter: must be 'BHARATI' or 'MAITRI'"
    });
    return null;
  }

  const normalized = raw.trim().toUpperCase();
  if (!VALID_STATIONS.has(normalized)) {
    res.status(400).json({
      success: false,
      error: `Invalid station '${raw}'. Must be 'BHARATI' or 'MAITRI'`
    });
    return null;
  }

  return normalized as StationId;
}
