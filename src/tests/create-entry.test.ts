import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Create Entry API", () => {
  beforeAll(async () => {
    await clearDatabase();
  });

  it("should create a new movie entry", async () => {
    const newEntry = {
      title: "Test Movie",
      type: "Movie",
      director: "Test Director",
      budget: 1000000,
      location: "Test Location",
      duration: 120,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry),
    });

    expect(response.status).toBe(201);
    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.data).toHaveProperty("id");
    expect(data.data.title).toBe(newEntry.title);
    expect(data.data.type).toBe(newEntry.type);
    expect(data.data.director).toBe(newEntry.director);
  });

  it("should create a new TV show entry", async () => {
    const newEntry = {
      title: "Test TV Show",
      type: "TV Show",
      director: "Test Director",
      budget: 500000,
      location: "Test Location",
      duration: 45,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry),
    });

    expect(response.status).toBe(201);
    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.data.type).toBe("TV Show");
  });

  it("should include timestamps in created entry", async () => {
    const newEntry = {
      title: "Timestamped Movie",
      type: "Movie",
      director: "Test Director",
      budget: 1000000,
      location: "Test Location",
      duration: 120,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEntry),
    });

    const data = (await response.json()) as any;
    expect(data.data).toHaveProperty("createdAt");
    expect(data.data).toHaveProperty("updatedAt");
  });
});
