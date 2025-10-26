import { db } from "./db";
import { entries } from "./db/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    await db.delete(entries);
    console.log("✓ Cleared existing entries");

    const sampleEntries = [
      {
        title: "The Shawshank Redemption",
        type: "Movie",
        director: "Frank Darabont",
        budget: 25000000,
        location: "Ohio, USA",
        duration: 142,
        year: 1994,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Inception",
        type: "Movie",
        director: "Christopher Nolan",
        budget: 160000000,
        location: "Various international locations",
        duration: 148,
        year: 2010,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Breaking Bad",
        type: "TV Show",
        director: "Vince Gilligan",
        budget: 3000000,
        location: "Albuquerque, New Mexico",
        duration: 47,
        year: 2008,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Game of Thrones",
        type: "TV Show",
        director: "David Benioff & D.B. Weiss",
        budget: 10000000,
        location: "Various locations (Croatia, Ireland, Iceland)",
        duration: 57,
        year: 2011,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "The Dark Knight",
        type: "Movie",
        director: "Christopher Nolan",
        budget: 185000000,
        location: "Chicago, USA",
        duration: 152,
        year: 2008,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: "Stranger Things",
        type: "TV Show",
        director: "The Duffer Brothers",
        budget: 8000000,
        location: "Atlanta, Georgia",
        duration: 51,
        year: 2016,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await db.insert(entries).values(sampleEntries);
    console.log(`✓ Inserted ${sampleEntries.length} sample entries`);

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
