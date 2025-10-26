# Favorite Movies & TV Shows API# Favorite Movies & TV Shows API# Favorite Movies & TV Shows API```txt

A RESTful backend service for managing your favorite movies and TV shows. Built with Hono, Drizzle ORM, Neon PostgreSQL, and Zod, deployed on Cloudflare Workers.A RESTful backend service built with **Hono**, **Drizzle ORM**, **Neon PostgreSQL**, **Zod**, and deployed on **Cloudflare Workers**.npm install

## Features## 🚀 FeaturesA RESTful backend service built with **Hono**, **Drizzle ORM**, **Neon PostgreSQL**, **Zod**, and **Bun** for managing a list of favorite movies and TV shows.npm run dev

- Add, update, and delete movie/TV show entries- ✅ Add new movie/TV show entries````

- List all entries with pagination

- Search across titles, directors, and locations- ✅ List all entries with pagination

- Input validation with Zod

- Type-safe database operations with Drizzle ORM- ✅ Update existing entries## 🚀 Features

- Serverless PostgreSQL with Neon

- Comprehensive test suite with Vitest- ✅ Delete entries

- Code formatting with Prettier

- ✅ Search entries by title```txt

## Tech Stack

- ✅ Input validation with Zod

- **Runtime**: Cloudflare Workers

- **Framework**: Hono- ✅ Type-safe database queries with Drizzle ORM- ✅ Add new movie/TV show entriesnpm run deploy

- **Database**: Neon PostgreSQL (serverless)

- **ORM**: Drizzle ORM- ✅ Serverless PostgreSQL with Neon

- **Validation**: Zod

- **Testing**: Vitest- ✅ Deployed on Cloudflare Workers- ✅ List all entries with pagination```

- **Formatting**: Prettier

- **Language**: TypeScript- ✅ Comprehensive test suite with Vitest

## Prerequisites- ✅ Code formatted with Prettier- ✅ Update existing entries

- [Bun](https://bun.sh/) installed## 🛠️ Technology Stack- ✅ Delete entries[For generating/synchronizing types based on your Worker configuration run](https://developers.cloudflare.com/workers/wrangler/commands/#types):

- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) for Cloudflare Workers

- Neon PostgreSQL database ([neon.tech](https://neon.tech))- **Runtime**: Cloudflare Workers- ✅ Search entries by title

- Cloudflare account

- **Framework**: Hono

## Getting Started

- **Database**: Neon PostgreSQL- ✅ Input validation with Zod```txt

### 1. Clone and install

- **ORM**: Drizzle ORM

```bash

git clone <your-repo-url>- **Validation**: Zod- ✅ Type-safe database queries with Drizzle ORMnpm run cf-typegen

cd demo-backend

bun install- **Testing**: Vitest with @cloudflare/vitest-pool-workers

```

- **Code Formatting**: Prettier- ✅ PostgreSQL database with Neon serverless```

### 2. Environment setup

- **Language**: TypeScript

Create `.env`:

## 📋 Prerequisites

```bash

DATABASE_URL=postgresql://username:password@host/database?sslmode=require## 🛠️ Technology StackPass the `CloudflareBindings` as generics when instantiation `Hono`:

```

- [Bun](https://bun.sh/) installed on your machine

### 3. Database setup

- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) for Cloudflare Workers

`````bash

bun run db:push- A Neon PostgreSQL database (free tier available at [neon.tech](https://neon.tech))

bun run db:seed

```- Cloudflare account (for deployment)- **Runtime**: Bun```ts



### 4. Start development server## 🏁 Getting Started- **Framework**: Hono// src/index.ts



```bash### 1. Clone the repository- **Database**: Neon PostgreSQLconst app = new Hono<{ Bindings: CloudflareBindings }>()

bun run dev

````bash- **ORM**: Drizzle ORM`



Server runs at `http://127.0.0.1:8787`git clone <your-repo-url>



## API Endpointscd demo-backend- **Validation**: Zod



### Health Check````- **Language**: TypeScript



`````

GET /

````### 2. Install dependencies## 📋 Prerequisites



Returns API info and available endpoints.



### Create Entry```bash- [Bun](https://bun.sh/) installed on your machine



```bun install- A Neon PostgreSQL database (free tier available at [neon.tech](https://neon.tech))

POST /api/entries

````

**Body:**## 🏁 Getting Started

````````json### 3. Environment Configuration

{

  "title": "The Matrix",### 1. Clone the repository

  "type": "Movie",

  "director": "The Wachowskis",Create a `.env` file in the root directory:

  "budget": 63000000,

  "location": "Sydney, Australia",````bash

  "duration": 136,

  "year": 1999```bashgit clone <your-repo-url>

}

```DATABASE_URL=postgresql://username:password@host/database?sslmode=requirecd demo-backend



### List Entries````



```Replace the connection string with your Neon PostgreSQL credentials.### 2. Install dependencies

GET /api/entries?page=1&limit=10

```### 4. Setup Database```bash



**Query params:**bun install

- `page` (default: 1)

- `limit` (default: 10, max: 100)Push the schema to the database:```



### Get Single Entry```````bash### 3. Environment Configuration



```bun run db:push

GET /api/entries/:id

``````Create a `.env` file in the root directory:



### Update Entry



```### 5. Seed the Database```bash

PUT /api/entries/:id

```DATABASE_URL=postgresql://username:password@host/database?sslmode=require



All fields optional in body.Populate the database with sample data:```



### Delete Entry



``````bashReplace the connection string with your Neon PostgreSQL credentials.

DELETE /api/entries/:id

```bun run db:seed



### Search Entries```### 4. Generate and Push Database Schema



````````

GET /api/entries/search?query=inception&page=1&limit=10

```````This will add 6 sample entries (3 movies and 3 TV shows).Generate the migration files:



Searches across title, director, and location fields.



**Query params:**### 6. Start Development Server```bash

- `query` (required)

- `page` (default: 1)bun run db:generate

- `limit` (default: 10, max: 100)

```bash```

## Database Schema

bun run dev

### `entries` table

```Push the schema to the database:

| Column    | Type         | Description             |

| --------- | ------------ | ----------------------- |

| id        | serial       | Primary key             |

| title     | varchar(255) | Movie/TV show title     |The server will start at `http://127.0.0.1:8787````bash

| type      | varchar(50)  | "Movie" or "TV Show"    |

| director  | varchar(255) | Director name           |bun run db:push

| budget    | integer      | Budget amount           |

| location  | varchar(255) | Filming location        |## 📚 API Endpoints```

| duration  | integer      | Duration (minutes)      |

| year      | integer      | Release year            |

| createdAt | timestamp    | Creation timestamp      |

| updatedAt | timestamp    | Last update timestamp   |### Base URL (Development)### 5. Seed the Database



## Validation Rules



### Create Entry```Populate the database with sample data:



- `title`: 1-255 characters, requiredhttp://127.0.0.1:8787

- `type`: "Movie" or "TV Show", required

- `director`: 1-255 characters, required``````bash

- `budget`: Positive integer, required

- `location`: 1-255 characters, requiredbun run db:seed

- `duration`: Positive integer (minutes), required

- `year`: 1888 to current year + 5, required### 1. Health Check```



### Update Entry



All fields optional, same rules apply when provided.```This will add 6 sample entries (3 movies and 3 TV shows).



## Available ScriptsGET /



```bash```### 6. Start the Development Server

bun run dev              # Start Cloudflare Workers dev server

bun run deploy           # Deploy to Cloudflare Workers

bun run test             # Run tests

bun run test:ui          # Run tests with UI**Response:**```bash

bun run format           # Format code with Prettier

bun run db:push          # Push schema to databasebun run dev

bun run db:studio        # Open Drizzle Studio

bun run db:seed          # Seed database```json```

```````

{

## Testing

"message": "Favorite Movies & TV Shows API",The server will start at `http://localhost:3000`

Run the test suite:

"version": "1.0.0",

```bash

bun run test  "endpoints": {## 📚 API Endpoints

```

    "health": "/",

Tests automatically clear the database before each suite to ensure clean state and consistent results.

    "entries": "/api/entries",### Base URL

## Deployment

    "search": "/api/entries/search"

1. Login to Cloudflare:

}```

```bash

wrangler login}http://localhost:3000

```

`````

2. Deploy:

### 2. Create Entry### 1. Health Check

```bash

bun run deploy```

```

POST /api/entriesGET /

3. Add `DATABASE_URL` as environment variable in Cloudflare dashboard.

```

## Error Responses

**Request Body:\*\***Response:\*\*

All endpoints return consistent error format:

`json`json

```json

{{{

  "success": false,

  "error": "Error message""title": "The Matrix", "message": "Favorite Movies & TV Shows API",

}

```"type": "Movie", "version": "1.0.0",



**Status codes:**"director": "The Wachowskis", "endpoints": {

- 200: Success

- 201: Created"budget": 63000000, "health": "/",

- 400: Bad request/validation error

- 404: Not found"location": "Sydney, Australia", "entries": "/api/entries",

- 500: Server error

"duration": 136, "search": "/api/entries/search"

## Project Structure

"year": 1999 }

```

demo-backend/}}

├── src/

│   ├── db/````

│   │   ├── index.ts          # Database connection

│   │   └── schema.ts         # Schema definitions

│   ├── routes/

│   │   └── entries.ts        # Route handlers**Response (201):**### 2. Create Entry

│   ├── tests/

│   │   ├── setup.ts          # Test utilities

│   │   └── *.test.ts         # Test files

│   ├── validators/```json```

│   │   └── entry.ts          # Zod schemas

│   ├── index.ts              # Main app{POST /api/entries

│   └── seed.ts               # Seed script

├── .env                      # Environment variables  "success": true,```

├── drizzle.config.ts         # Drizzle config

├── vitest.config.ts          # Vitest config  "data": {

├── wrangler.jsonc            # Cloudflare config

└── package.json              # Dependencies    "id": 1,**Request Body:**

```

    "title": "The Matrix",

## License

    "type": "Movie",```json

MIT

    "director": "The Wachowskis",{

    "budget": 63000000,  "title": "The Matrix",

    "location": "Sydney, Australia",  "type": "Movie",

    "duration": 136,  "director": "The Wachowskis",

    "year": 1999,  "budget": 63000000,

    "createdAt": "2025-10-26T12:00:00.000Z",  "location": "Sydney, Australia",

    "updatedAt": "2025-10-26T12:00:00.000Z"  "duration": 136,

  }  "year": 1999

}}

````

### 3. List Entries (with Pagination)**Response:**

````json

GET /api/entries?page=1&limit=10{

```  "success": true,

  "data": {

**Query Parameters:**    "id": 1,

    "title": "The Matrix",

- `page` (optional, default: 1) - Page number    "type": "Movie",

- `limit` (optional, default: 10, max: 100) - Items per page    "director": "The Wachowskis",

    "budget": 63000000,

### 4. Get Single Entry    "location": "Sydney, Australia",

    "duration": 136,

```    "year": 1999,

GET /api/entries/:id    "createdAt": "2025-10-26T12:00:00.000Z",

```    "updatedAt": "2025-10-26T12:00:00.000Z"

  }

### 5. Update Entry}

```

```

PUT /api/entries/:id### 3. List Entries (with Pagination)

```

```

**Request Body (all fields optional):**GET /api/entries?page=1&limit=10

```

```json

{**Query Parameters:**

  "title": "Updated Title",

  "budget": 30000000,- `page` (optional, default: 1) - Page number

  "duration": 150- `limit` (optional, default: 10, max: 100) - Items per page

}

```**Response:**



### 6. Delete Entry```json

{

```  "success": true,

DELETE /api/entries/:id  "data": [

```    {

      "id": 1,

### 7. Search Entries      "title": "The Shawshank Redemption",

      "type": "Movie",

```      "director": "Frank Darabont",

GET /api/entries/search?title=dark&page=1&limit=10      "budget": 25000000,

```      "location": "Ohio, USA",

      "duration": 142,

**Query Parameters:**      "year": 1994,

      "createdAt": "2025-10-26T12:00:00.000Z",

- `title` (required) - Search query for title      "updatedAt": "2025-10-26T12:00:00.000Z"

- `page` (optional, default: 1)    }

- `limit` (optional, default: 10, max: 100)  ],

  "pagination": {

## 📊 Database Schema    "page": 1,

    "limit": 10,

### `entries` Table    "total": 6,

    "totalPages": 1

| Column    | Type         | Constraints | Description            |  }

| --------- | ------------ | ----------- | ---------------------- |}

| id        | serial       | PRIMARY KEY | Auto-incrementing ID   |```

| title     | varchar(255) | NOT NULL    | Title of movie/TV show |

| type      | varchar(50)  | NOT NULL    | 'Movie' or 'TV Show'   |### 4. Get Single Entry

| director  | varchar(255) | NOT NULL    | Director name          |

| budget    | integer      | NOT NULL    | Budget amount          |```

| location  | varchar(255) | NOT NULL    | Filming location       |GET /api/entries/:id

| duration  | integer      | NOT NULL    | Duration in minutes    |```

| year      | integer      | NOT NULL    | Year of release        |

| createdAt | timestamp    | NOT NULL    | Creation timestamp     |**Response:**

| updatedAt | timestamp    | NOT NULL    | Last update timestamp  |

```json

## 🔧 Available Scripts{

  "success": true,

```bash  "data": {

bun run dev              # Start Cloudflare Workers dev server    "id": 1,

bun run deploy           # Deploy to Cloudflare Workers    "title": "The Shawshank Redemption",

bun run start            # Start local Bun server    "type": "Movie",

bun run test             # Run Vitest tests    "director": "Frank Darabont",

bun run test:ui          # Run Vitest with UI    "budget": 25000000,

bun run test:coverage    # Run tests with coverage    "location": "Ohio, USA",

bun run format           # Format code with Prettier    "duration": 142,

bun run format:check     # Check code formatting    "year": 1994,

bun run db:push          # Push schema to database    "createdAt": "2025-10-26T12:00:00.000Z",

bun run db:studio        # Open Drizzle Studio GUI    "updatedAt": "2025-10-26T12:00:00.000Z"

bun run db:seed          # Seed database with sample data  }

bun run cf-typegen       # Generate Cloudflare Worker types}

````

## 🧪 Running Tests### 5. Update Entry

The project includes comprehensive tests for all API endpoints using Vitest with Cloudflare Workers pool:```

PUT /api/entries/:id

`bash`

bun run test

````**Request Body (all fields optional):**



To run tests with UI:```json

{

```bash  "title": "Updated Title",

bun run test:ui  "budget": 30000000,

```  "duration": 150

}

## 📦 Drizzle Studio```



View and manage your database with Drizzle Studio:**Response:**



```bash```json

bun run db:studio{

```  "success": true,

  "data": {

This will open a web interface where you can browse tables, view data, and run queries.    "id": 1,

    "title": "Updated Title",

## 🚀 Deployment    "type": "Movie",

    "director": "Frank Darabont",

### Deploy to Cloudflare Workers    "budget": 30000000,

    "location": "Ohio, USA",

1. Login to Cloudflare:    "duration": 150,

    "year": 1994,

```bash    "createdAt": "2025-10-26T12:00:00.000Z",

wrangler login    "updatedAt": "2025-10-26T13:00:00.000Z"

```  }

}

2. Deploy:```



```bash### 6. Delete Entry

bun run deploy

````

DELETE /api/entries/:id

3. Set environment variables in Cloudflare dashboard:```
   - Go to your Worker settings

   - Add `DATABASE_URL` as an environment variable**Response:**

## ✅ Validation Rules```json

{

### Create Entry "success": true,

"message": "Entry deleted successfully",

- `title`: Required, 1-255 characters "data": {

- `type`: Required, must be "Movie" or "TV Show" "id": 1,

- `director`: Required, 1-255 characters "title": "The Shawshank Redemption",

- `budget`: Required, positive integer ...

- `location`: Required, 1-255 characters }

- `duration`: Required, positive integer (minutes)}

- `year`: Required, integer between 1888 and current year + 5```

### Update Entry### 7. Search Entries (Bonus)

- All fields are optional```

- Same validation rules apply when providedGET /api/entries/search?title=dark&page=1&limit=10

````

### Pagination

**Query Parameters:**

- `page`: Positive integer, default 1

- `limit`: Positive integer, default 10, max 100- `title` (required) - Search query for title

- `page` (optional, default: 1) - Page number

### Search- `limit` (optional, default: 10, max: 100) - Items per page



- `title`: Required, minimum 1 character**Response:**



## 🏗️ Project Structure```json

{

```  "success": true,

demo-backend/  "data": [

├── src/    {

│   ├── db/      "id": 5,

│   │   ├── index.ts          # Database connection      "title": "The Dark Knight",

│   │   └── schema.ts         # Drizzle schema definitions      "type": "Movie",

│   ├── routes/      ...

│   │   └── entries.ts        # API route handlers    }

│   ├── validators/  ],

│   │   └── entry.ts          # Zod validation schemas  "pagination": {

│   ├── index.ts              # Main Hono app    "page": 1,

│   ├── index.test.ts         # Test suite    "limit": 10,

│   └── seed.ts               # Database seeding script    "total": 1,

├── .env                      # Environment variables    "totalPages": 1

├── .env.example              # Environment template  }

├── .prettierrc               # Prettier configuration}

├── drizzle.config.ts         # Drizzle configuration```

├── vitest.config.ts          # Vitest configuration

├── wrangler.jsonc            # Cloudflare Workers config## 📊 Database Schema

├── package.json              # Dependencies and scripts

└── tsconfig.json             # TypeScript configuration### `entries` Table

````

| Column | Type | Constraints | Description |

## 🚦 Error Handling| --------- | ------------ | ----------- | -------------------------------- |

| id | serial | PRIMARY KEY | Auto-incrementing ID |

All endpoints return consistent error responses:| title | varchar(255) | NOT NULL | Title of movie/TV show |

| type | varchar(50) | NOT NULL | 'Movie' or 'TV Show' |

````json| director  | varchar(255) | NOT NULL    | Director name                    |

{| budget    | integer      | NOT NULL    | Budget in smallest currency unit |

  "success": false,| location  | varchar(255) | NOT NULL    | Filming location                 |

  "error": "Error message description"| duration  | integer      | NOT NULL    | Duration in minutes              |

}| year      | integer      | NOT NULL    | Year of release                  |

```| createdAt | timestamp    | NOT NULL    | Creation timestamp               |

| updatedAt | timestamp    | NOT NULL    | Last update timestamp            |

HTTP Status Codes:

## 🧪 Sample Seed Data

- `200` - Success

- `201` - CreatedThe seed script includes:

- `400` - Bad Request (validation errors)

- `404` - Not Found**Movies:**

- `500` - Internal Server Error

1. The Shawshank Redemption (1994)

## 📝 Code Quality2. Inception (2010)

3. The Dark Knight (2008)

- ✅ TypeScript for type safety

- ✅ Prettier for code formatting**TV Shows:**

- ✅ Zod for runtime validation

- ✅ Comprehensive test coverage1. Breaking Bad (2008)

- ✅ No comments in code (self-documenting)2. Game of Thrones (2011)

3. Stranger Things (2016)

## 🌐 Cloudflare Workers Benefits

## 🔧 Available Scripts

- ⚡ Lightning fast edge computing

- 🌍 Global distribution```bash

- 💰 Generous free tier# Start development server with hot reload

- 🔒 Built-in DDoS protectionbun run dev

- 📈 Auto-scaling

# Start production server

## 📄 Licensebun run start



MIT# Generate database migration files

bun run db:generate

---

# Push schema changes to database

**Built with ❤️ using Hono, Drizzle, Neon PostgreSQL, and Cloudflare Workers**bun run db:push


# Open Drizzle Studio (Database GUI)
bun run db:studio

# Seed database with sample data
bun run db:seed
````

## ✅ Validation Rules

### Create Entry

- `title`: Required, 1-255 characters
- `type`: Required, must be "Movie" or "TV Show"
- `director`: Required, 1-255 characters
- `budget`: Required, positive integer
- `location`: Required, 1-255 characters
- `duration`: Required, positive integer (minutes)
- `year`: Required, integer between 1888 and current year + 5

### Update Entry

- All fields are optional
- Same validation rules apply when provided

### Pagination

- `page`: Positive integer, default 1
- `limit`: Positive integer, default 10, max 100

### Search

- `title`: Required, minimum 1 character

## 🏗️ Project Structure

```
demo-backend/
├── src/
│   ├── db/
│   │   ├── index.ts          # Database connection
│   │   └── schema.ts         # Drizzle schema definitions
│   ├── routes/
│   │   └── entries.ts        # API route handlers
│   ├── validators/
│   │   └── entry.ts          # Zod validation schemas
│   ├── index.ts              # Main application entry
│   └── seed.ts               # Database seeding script
├── drizzle/                  # Migration files (auto-generated)
├── .env                      # Environment variables (gitignored)
├── .env.example              # Environment template
├── drizzle.config.ts         # Drizzle configuration
├── package.json              # Dependencies and scripts
└── tsconfig.json             # TypeScript configuration
```

## 🚦 Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message description"
}
```

HTTP Status Codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## 📝 Notes

- Budget is stored as an integer (in cents or smallest currency unit)
- Duration is stored in minutes
- All timestamps are in UTC
- Search is case-insensitive
- Pagination uses offset-based pagination

## 🤝 Contributing

Feel free to submit issues and pull requests!

## 📄 License

MIT

---

**Built with ❤️ using Bun, Hono, Drizzle, and Neon PostgreSQL**
`````
