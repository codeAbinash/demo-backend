import { Hono } from "hono";
import { db } from "../db";
import { entries } from "../db/schema";
import {
  createEntrySchema,
  updateEntrySchema,
  paginationSchema,
  searchSchema,
} from "../validators/entry";
import { eq, ilike, sql } from "drizzle-orm";
import { zValidator } from "@hono/zod-validator";

const app = new Hono();

app.post("/", zValidator("json", createEntrySchema), async (c) => {
  try {
    const data = c.req.valid("json");

    const [newEntry] = await db
      .insert(entries)
      .values({
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return c.json(
      {
        success: true,
        data: newEntry,
      },
      201
    );
  } catch (error) {
    console.error("Error creating entry:", error);
    return c.json(
      {
        success: false,
        error: "Failed to create entry",
      },
      500
    );
  }
});

app.get("/", zValidator("query", paginationSchema), async (c) => {
  try {
    const { page, limit } = c.req.valid("query");
    const offset = (page - 1) * limit;

    const [allEntries, [{ count }]] = await Promise.all([
      db
        .select()
        .from(entries)
        .limit(limit)
        .offset(offset)
        .orderBy(entries.createdAt),
      db
        .select({ count: sql<number>`cast(count(*) as integer)` })
        .from(entries),
    ]);

    const totalPages = Math.ceil(count / limit);

    return c.json({
      success: true,
      data: allEntries,
      pagination: {
        page,
        limit,
        total: count,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Error fetching entries:", error);
    return c.json(
      {
        success: false,
        error: "Failed to fetch entries",
      },
      500
    );
  }
});

app.get("/search", zValidator("query", searchSchema), async (c) => {
  try {
    const { query, page, limit } = c.req.valid("query");
    const offset = (page - 1) * limit;

    const searchPattern = `%${query}%`;

    const [searchResults, [{ count }]] = await Promise.all([
      db
        .select()
        .from(entries)
        .where(
          sql`${ilike(entries.title, searchPattern)} OR ${ilike(entries.director, searchPattern)} OR ${ilike(entries.location, searchPattern)}`
        )
        .limit(limit)
        .offset(offset)
        .orderBy(entries.createdAt),
      db
        .select({ count: sql<number>`cast(count(*) as integer)` })
        .from(entries)
        .where(
          sql`${ilike(entries.title, searchPattern)} OR ${ilike(entries.director, searchPattern)} OR ${ilike(entries.location, searchPattern)}`
        ),
    ]);

    const totalPages = Math.ceil(count / limit);

    return c.json({
      success: true,
      data: searchResults,
      pagination: {
        page,
        limit,
        total: count,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Error searching entries:", error);
    return c.json(
      {
        success: false,
        error: "Failed to search entries",
      },
      500
    );
  }
});

app.get("/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));

    if (isNaN(id)) {
      return c.json(
        {
          success: false,
          error: "Invalid ID format",
        },
        400
      );
    }

    const [entry] = await db
      .select()
      .from(entries)
      .where(eq(entries.id, id))
      .limit(1);

    if (!entry) {
      return c.json(
        {
          success: false,
          error: "Entry not found",
        },
        404
      );
    }

    return c.json({
      success: true,
      data: entry,
    });
  } catch (error) {
    console.error("Error fetching entry:", error);
    return c.json(
      {
        success: false,
        error: "Failed to fetch entry",
      },
      500
    );
  }
});

app.put("/:id", zValidator("json", updateEntrySchema), async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const data = c.req.valid("json");

    if (isNaN(id)) {
      return c.json(
        {
          success: false,
          error: "Invalid ID format",
        },
        400
      );
    }

    if (Object.keys(data).length === 0) {
      return c.json(
        {
          success: false,
          error: "No fields to update",
        },
        400
      );
    }

    const [updatedEntry] = await db
      .update(entries)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(entries.id, id))
      .returning();

    if (!updatedEntry) {
      return c.json(
        {
          success: false,
          error: "Entry not found",
        },
        404
      );
    }

    return c.json({
      success: true,
      data: updatedEntry,
    });
  } catch (error) {
    console.error("Error updating entry:", error);
    return c.json(
      {
        success: false,
        error: "Failed to update entry",
      },
      500
    );
  }
});

app.delete("/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));

    if (isNaN(id)) {
      return c.json(
        {
          success: false,
          error: "Invalid ID format",
        },
        400
      );
    }

    const [deletedEntry] = await db
      .delete(entries)
      .where(eq(entries.id, id))
      .returning();

    if (!deletedEntry) {
      return c.json(
        {
          success: false,
          error: "Entry not found",
        },
        404
      );
    }

    return c.json({
      success: true,
      message: "Entry deleted successfully",
      data: deletedEntry,
    });
  } catch (error) {
    console.error("Error deleting entry:", error);
    return c.json(
      {
        success: false,
        error: "Failed to delete entry",
      },
      500
    );
  }
});

export default app;
