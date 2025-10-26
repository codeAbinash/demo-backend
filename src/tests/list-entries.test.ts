import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("List Entries API", () => {
  beforeAll(async () => {
    await clearDatabase();

    await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "List Test Movie 1",
        type: "Movie",
        director: "Director 1",
        budget: 1000000,
        location: "Location 1",
        duration: 120,
        year: 2024,
      }),
    });

    await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "List Test Movie 2",
        type: "Movie",
        director: "Director 2",
        budget: 2000000,
        location: "Location 2",
        duration: 130,
        year: 2024,
      }),
    });
  });

  it("should list all entries with default pagination", async () => {
    const response = await app.request("/api/entries");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data).toHaveProperty("data");
    expect(data).toHaveProperty("pagination");
    expect(Array.isArray(data.data)).toBe(true);
    expect(data.pagination.page).toBe(1);
    expect(data.pagination.limit).toBe(10);
  });

  it("should respect pagination parameters", async () => {
    const response = await app.request("/api/entries?page=1&limit=5");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.pagination.page).toBe(1);
    expect(data.pagination.limit).toBe(5);
    expect(data.data.length).toBeLessThanOrEqual(5);
  });

  it("should handle page 2", async () => {
    const response = await app.request("/api/entries?page=2&limit=3");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.pagination.page).toBe(2);
  });

  it("should return pagination metadata", async () => {
    const response = await app.request("/api/entries");
    const data = (await response.json()) as any;
    expect(data.pagination).toHaveProperty("total");
    expect(data.pagination).toHaveProperty("totalPages");
  });
});
