import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Validation Tests", () => {
  beforeAll(async () => {
    await clearDatabase();
  });

  it("should fail with missing required fields", async () => {
    const invalidEntry = {
      title: "Test Movie",
      type: "Movie",
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidEntry),
    });

    expect(response.status).toBe(400);
  });

  it("should fail with invalid type", async () => {
    const invalidEntry = {
      title: "Test",
      type: "Series",
      director: "Test",
      budget: 1000000,
      location: "Test",
      duration: 120,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidEntry),
    });

    expect(response.status).toBe(400);
  });

  it("should fail with invalid year (too old)", async () => {
    const invalidEntry = {
      title: "Test",
      type: "Movie",
      director: "Test",
      budget: 1000000,
      location: "Test",
      duration: 120,
      year: 1800,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidEntry),
    });

    expect(response.status).toBe(400);
  });

  it("should fail with negative budget", async () => {
    const invalidEntry = {
      title: "Test",
      type: "Movie",
      director: "Test",
      budget: -1000,
      location: "Test",
      duration: 120,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidEntry),
    });

    expect(response.status).toBe(400);
  });

  it("should fail with negative duration", async () => {
    const invalidEntry = {
      title: "Test",
      type: "Movie",
      director: "Test",
      budget: 1000000,
      location: "Test",
      duration: -120,
      year: 2024,
    };

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(invalidEntry),
    });

    expect(response.status).toBe(400);
  });
});
