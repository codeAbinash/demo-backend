import { describe, it, expect, beforeAll } from "vitest";
import app from "../index";
import { clearDatabase } from "./setup";

describe("Update Entry API", () => {
  let testEntryId: number;

  beforeAll(async () => {
    await clearDatabase();

    const response = await app.request("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Update Test Movie",
        type: "Movie",
        director: "Original Director",
        budget: 1000000,
        location: "Original Location",
        duration: 120,
        year: 2024,
      }),
    });

    const data = (await response.json()) as any;
    testEntryId = data.data.id;
  });

  it("should update entry with partial data", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Updated Title",
      }),
    });

    expect(response.status).toBe(200);
    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.data.title).toBe("Updated Title");
    expect(data.data.director).toBe("Original Director");
  });

  it("should update entry with full data", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Fully Updated Movie",
        type: "Movie",
        director: "New Director",
        budget: 5000000,
        location: "New Location",
        duration: 150,
        year: 2025,
      }),
    });

    expect(response.status).toBe(200);
    const data = (await response.json()) as any;
    expect(data.success).toBe(true);
    expect(data.data.title).toBe("Fully Updated Movie");
    expect(data.data.director).toBe("New Director");
    expect(data.data.budget).toBe(5000000);
    expect(data.data.year).toBe(2025);
  });

  it("should return 404 for non-existent entry", async () => {
    const response = await app.request("/api/entries/999999", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "This Should Fail",
      }),
    });

    expect(response.status).toBe(404);
    const data = (await response.json()) as any;
    expect(data.success).toBe(false);
  });

  it("should validate updated data", async () => {
    const response = await app.request(`/api/entries/${testEntryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        budget: -5000,
      }),
    });

    expect(response.status).toBe(400);
  });

  it("should update updatedAt timestamp", async () => {
    const getBefore = await app.request(`/api/entries/${testEntryId}`);
    const dataBefore = (await getBefore.json()) as any;
    const beforeTimestamp = dataBefore.data.updatedAt;

    await new Promise((resolve) => setTimeout(resolve, 100));

    await app.request(`/api/entries/${testEntryId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Timestamp Test",
      }),
    });

    const getAfter = await app.request(`/api/entries/${testEntryId}`);
    const dataAfter = (await getAfter.json()) as any;
    const afterTimestamp = dataAfter.data.updatedAt;

    expect(afterTimestamp).not.toBe(beforeTimestamp);
  });
});
