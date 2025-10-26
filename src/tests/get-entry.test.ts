import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Get Entry by ID API", () => {
  let testEntryId: number;

  beforeAll(async () => {
    await clearDatabase();

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Get Test Movie",
        type: "Movie",
        director: "Test Director",
        budget: 1000000,
        location: "Test Location",
        duration: 120,
        year: 2024,
      }),
    });

    const data = (await response.json()) as any;
    testEntryId = data.data.id;
  });

  it("should get a single entry by ID", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`);
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.data.id).toBe(testEntryId);
    expect(data.data.title).toBe("Get Test Movie");
  });

  it("should return 404 for non-existent entry", async () => {
    const response = await app.request("/api/entries/999999");
    expect(response.status).toBe(404);

    const data = (await response.json()) as any;
    expect(data.success).toBe(false);
  });

  it("should return 400 for invalid ID format", async () => {
    const response = await app.request("/api/entries/invalid");
    expect(response.status).toBe(400);
  });

  it("should return complete entry data", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`);
    const data = (await response.json()) as any;

    expect(data.data).toHaveProperty("title");
    expect(data.data).toHaveProperty("type");
    expect(data.data).toHaveProperty("director");
    expect(data.data).toHaveProperty("budget");
    expect(data.data).toHaveProperty("location");
    expect(data.data).toHaveProperty("duration");
    expect(data.data).toHaveProperty("year");
    expect(data.data).toHaveProperty("createdAt");
    expect(data.data).toHaveProperty("updatedAt");
  });
});
