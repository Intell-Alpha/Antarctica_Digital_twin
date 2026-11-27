import { TelemetryGenerator } from "../services/telemetryGenerator";

describe("TelemetryGenerator Service", () => {
  it("should generate a valid live snapshot for BHARATI", () => {
    const snapshot = TelemetryGenerator.getLiveSnapshot("BHARATI");

    expect(snapshot).toBeDefined();
    expect(snapshot.stationId).toBe("BHARATI");
    expect(snapshot.timestamp).toBeDefined();
    expect(snapshot.liveStatus).toHaveProperty("stationHealthScore");
    expect(snapshot.liveStatus).toHaveProperty("outsideTempC");
    expect(snapshot.liveStatus).toHaveProperty("katabaticWindKmh");
    expect(snapshot.liveStatus).toHaveProperty("survivabilityDays");
    expect(snapshot.liveStatus).toHaveProperty("activeGeneratorsCount");
    expect(snapshot.latestLog).toHaveProperty("source", "SYS_CORE");
    expect(Array.isArray(snapshot.recentLogs)).toBe(true);
    expect(snapshot.recentLogs.length).toBeGreaterThan(0);
  });

  it("should generate a valid live snapshot for MAITRI", () => {
    const snapshot = TelemetryGenerator.getLiveSnapshot("MAITRI");

    expect(snapshot).toBeDefined();
    expect(snapshot.stationId).toBe("MAITRI");
    expect(snapshot.liveStatus.activeGeneratorsCount).toBeGreaterThanOrEqual(0);
  });
});
