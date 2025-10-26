import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Delete Entry API", () => {
  let testEntryId: number;

  beforeAll(async () => {
    await clearDatabase();

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Delete Test Movie",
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

  it("should delete an existing entry", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`, {
      method: "DELETE",
    });

    expect(response.status).toBe(200);
    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.message).toContain("deleted");
  });

  it("should return 404 after deletion", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`);
    expect(response.status).toBe(404);
  });

  it("should return 404 for non-existent entry", async () => {
    const response = await app.request("/api/entries/999999", {
      method: "DELETE",
    });

    expect(response.status).toBe(404);
    const data = (await response.json()) as any;
    expect(data.success).toBe(false);
  });

  it("should return 400 for invalid ID format", async () => {
    const response = await app.request("/api/entries/invalid", {
      method: "DELETE",
    });

    expect(response.status).toBe(400);
  });

  it("should successfully delete multiple entries", async () => {
    const createResponse1 = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Delete Test 1",
        type: "Movie",
        director: "Director",
        budget: 1000000,
        location: "Location",
        duration: 120,
        year: 2024,
      }),
    });

    const createResponse2 = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Delete Test 2",
        type: "TV Show",
        director: "Director",
        budget: 2000000,
        location: "Location",
        duration: 60,
        year: 2024,
      }),
    });

    const data1 = (await createResponse1.json()) as any;
    const data2 = (await createResponse2.json()) as any;

    const delete1 = await app.request(`/api/entries/${data1.data.id}`, {
      method: "DELETE",
    });
    const delete2 = await app.request(`/api/entries/${data2.data.id}`, {
      method: "DELETE",
    });

    expect(delete1.status).toBe(200);
    expect(delete2.status).toBe(200);
  });
});
