import {
  pgTable,
  integer,
  uuid,
  text,
} from "drizzle-orm/pg-core"
import { createdAt, id, updatedAt } from "../schemaHelpers"
import { UserTable } from "./user"
import { ProductTable } from "./product"

export const PurchasePendingTable = pgTable("purchasespending", {
  id,
  price: integer().notNull(),
  userId: uuid()
    .notNull()
    .references(() => UserTable.id, { onDelete: "restrict" }),
  productId: uuid()
    .notNull()
    .references(() => ProductTable.id, { onDelete: "restrict" }),
  trx: text().notNull().unique(),
  status: text("status").notNull().default("pending"),
  createdAt,
  updatedAt,
})