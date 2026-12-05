import { defineConfig } from 'prisma/config';

// Prisma 7: Verbindungs-URL für Migrate kommt aus der Umgebung (nicht mehr aus schema.prisma).
// process.env statt env(), damit `prisma generate` im Docker-Build ohne DATABASE_URL funktioniert.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL ?? '',
  },
});
