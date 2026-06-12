import "dotenv/config";
export default {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "npx tsx prisma/seed.ts",
  },
  datasource: {
    url: "postgresql://ramanraj@localhost:5432/postgres?sslmode=disable",
  },
};