import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Health Check API", () => {
  beforeAll(async () => {
    await clearDatabase();
  });

  it("should return API information", async () => {
    const response = await app.request("/");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data).toHaveProperty("message");
    expect(data).toHaveProperty("version");
    expect(data).toHaveProperty("endpoints");
    expect(data.message).toBe("Favorite Movies & TV Shows API");
  });

  it("should have correct version", async () => {
    const response = await app.request("/");
    const data = (await response.json()) as any;
    expect(data.version).toBe("1.0.0");
  });

  it("should list all available endpoints", async () => {
    const response = await app.request("/");
    const data = (await response.json()) as any;
    expect(data.endpoints).toHaveProperty("health");
    expect(data.endpoints).toHaveProperty("entries");
    expect(data.endpoints).toHaveProperty("search");
  });
});
