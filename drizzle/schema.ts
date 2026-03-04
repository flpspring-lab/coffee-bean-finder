import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Affiliate Click Tracking Table
 * Tracks every click on affiliate links for conversion analysis
 */
export const affiliateClicks = mysqlTable("affiliate_clicks", {
  id: int("id").autoincrement().primaryKey(),
  /** ID of the coffee bean that was clicked */
  coffeeId: varchar("coffeeId", { length: 128 }).notNull(),
  /** Name of the coffee for easier reporting */
  coffeeName: varchar("coffeeName", { length: 256 }).notNull(),
  /** The affiliate URL that was clicked */
  affiliateUrl: text("affiliateUrl").notNull(),
  /** Quiz answers that led to this recommendation (JSON) */
  quizAnswers: text("quizAnswers"),
  /** User agent for device analysis */
  userAgent: text("userAgent"),
  /** Referrer URL */
  referrer: text("referrer"),
  /** Timestamp of the click */
  clickedAt: timestamp("clickedAt").defaultNow().notNull(),
});

export type AffiliateClick = typeof affiliateClicks.$inferSelect;
export type InsertAffiliateClick = typeof affiliateClicks.$inferInsert;

/**
 * Coffee Reviews Table
 * Stores user reviews and ratings for coffee beans
 * Reviews require admin approval before being publicly visible
 */
export const coffeeReviews = mysqlTable("coffee_reviews", {
  id: int("id").autoincrement().primaryKey(),
  /** ID of the coffee bean being reviewed */
  coffeeId: varchar("coffeeId", { length: 128 }).notNull(),
  /** Name of the coffee for easier display */
  coffeeName: varchar("coffeeName", { length: 256 }).notNull(),
  /** User ID (foreign key to users table) - null for anonymous reviews */
  userId: int("userId"),
  /** User's display name at time of review */
  userName: varchar("userName", { length: 256 }),
  /** Star rating from 1-5 */
  rating: int("rating").notNull(),
  /** Optional review text */
  reviewText: text("reviewText"),
  /** Moderation status: pending (default), approved, rejected */
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  /** Admin note for rejection reason */
  adminNote: text("adminNote"),
  /** Timestamp of the review */
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  /** Last update timestamp */
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CoffeeReview = typeof coffeeReviews.$inferSelect;
export type InsertCoffeeReview = typeof coffeeReviews.$inferInsert;
