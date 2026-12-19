import { Response } from "express";
import { parseStationQuery } from "../utils/stationQuery";

function createMockResponse() {
  const res = {
    statusCode: 200,
    body: null as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    }
  };
  return res;
}

describe("parseStationQuery", () => {
  it("defaults to BHARATI when station is omitted", () => {
    const res = createMockResponse();
    expect(parseStationQuery(undefined, res as unknown as Response)).toBe("BHARATI");
    expect(res.statusCode).toBe(200);
  });

  it("normalizes valid station names case-insensitively", () => {
    const res = createMockResponse();
    expect(parseStationQuery("maitri", res as unknown as Response)).toBe("MAITRI");
    expect(parseStationQuery(" bharati ", res as unknown as Response)).toBe("BHARATI");
    expect(res.statusCode).toBe(200);
  });

  it("returns 400 and null for invalid station strings", () => {
    const res = createMockResponse();
    expect(parseStationQuery("INVALID", res as unknown as Response)).toBeNull();
    expect(res.statusCode).toBe(400);
  });

  it("returns 400 and null for non-string query values (e.g. arrays)", () => {
    const res = createMockResponse();
    expect(parseStationQuery(["bharati", "maitri"], res as unknown as Response)).toBeNull();
    expect(res.statusCode).toBe(400);
  });
});
