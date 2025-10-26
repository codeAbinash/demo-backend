import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Search Entries API", () => {
  beforeAll(async () => {
    await clearDatabase();

    await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Inception Search Test",
        type: "Movie",
        director: "Christopher Nolan",
        budget: 160000000,
        location: "USA",
        duration: 148,
        year: 2010,
      }),
    });

    await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Breaking Bad Search Test",
        type: "TV Show",
        director: "Vince Gilligan",
        budget: 3000000,
        location: "USA",
        duration: 50,
        year: 2008,
      }),
    });
  });

  it("should search entries by title", async () => {
    const response = await app.request("/api/entries/search?query=Inception");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(Array.isArray(data.data)).toBe(true);

    const inception = data.data.find(
      (entry: any) => entry.title === "Inception Search Test"
    );
    expect(inception).toBeDefined();
  });

  it("should search entries by director", async () => {
    const response = await app.request("/api/entries/search?query=Christopher");
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    const nolan = data.data.find(
      (entry: any) => entry.director === "Christopher Nolan"
    );
    expect(nolan).toBeDefined();
  });

  it("should return empty array for no matches", async () => {
    const response = await app.request(
      "/api/entries/search?query=NonExistentMovieXYZ123"
    );
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(Array.isArray(data.data)).toBe(true);
    expect(data.data.length).toBe(0);
  });

  it("should support pagination in search", async () => {
    const response = await app.request(
      "/api/entries/search?query=Search&limit=1"
    );
    expect(response.status).toBe(200);

    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.pagination).toBeDefined();
    expect(data.pagination.limit).toBe(1);
  });

  it("should be case-insensitive", async () => {
    const lowerCase = await app.request("/api/entries/search?query=inception");
    const upperCase = await app.request("/api/entries/search?query=INCEPTION");
    const mixedCase = await app.request("/api/entries/search?query=InCePtIoN");

    const data1 = (await lowerCase.json()) as any;
    const data2 = (await upperCase.json()) as any;
    const data3 = (await mixedCase.json()) as any;

    expect(data1.data.length).toBeGreaterThan(0);
    expect(data2.data.length).toBeGreaterThan(0);
    expect(data3.data.length).toBeGreaterThan(0);
  });

  it("should return 400 for missing query parameter", async () => {
    const response = await app.request("/api/entries/search");
    expect(response.status).toBe(400);
  });

  it("should search across multiple fields", async () => {
    const response = await app.request("/api/entries/search?query=USA");
    const data = (await response.json()) as any;

    const results = data.data.filter((entry: any) => entry.location === "USA");
    expect(results.length).toBeGreaterThan(0);
  });
});
