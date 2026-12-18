
import {
  pgTable,
  serial,
  varchar,
  integer,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),

    name: varchar("name", {
      length: 100,
    }).notNull(),

    age: integer(),

    email: varchar("email", {
      length: 255,
    })
      .notNull()
      .unique(),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("users_name_idx").on(table.name),

    index("users_age_created_at_idx").on(
      table.age,
      table.createdAt.desc(),
    ),
  ]
);
