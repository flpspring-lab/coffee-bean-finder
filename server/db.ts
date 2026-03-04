import { eq, sql, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, affiliateClicks, InsertAffiliateClick, coffeeReviews, InsertCoffeeReview, CoffeeReview } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============================================
// Affiliate Click Tracking Functions
// ============================================

/**
 * Record a click on an affiliate link
 */
export async function recordAffiliateClick(click: InsertAffiliateClick): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot record click: database not available");
    return;
  }

  try {
    await db.insert(affiliateClicks).values(click);
  } catch (error) {
    console.error("[Database] Failed to record affiliate click:", error);
    throw error;
  }
}

/**
 * Get all affiliate clicks with optional limit
 */
export async function getAllAffiliateClicks(limit: number = 100) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get clicks: database not available");
    return [];
  }

  return await db
    .select()
    .from(affiliateClicks)
    .orderBy(desc(affiliateClicks.clickedAt))
    .limit(limit);
}

/**
 * Get click statistics grouped by coffee
 */
export async function getClickStatsByCoffee() {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get stats: database not available");
    return [];
  }

  const result = await db
    .select({
      coffeeId: affiliateClicks.coffeeId,
      coffeeName: affiliateClicks.coffeeName,
      totalClicks: sql<number>`COUNT(*)`.as('totalClicks'),
      lastClick: sql<Date>`MAX(${affiliateClicks.clickedAt})`.as('lastClick'),
    })
    .from(affiliateClicks)
    .groupBy(affiliateClicks.coffeeId, affiliateClicks.coffeeName)
    .orderBy(sql`totalClicks DESC`);

  return result;
}

/**
 * Get click statistics for a specific time period
 */
export async function getClickStatsByPeriod(days: number = 30) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get stats: database not available");
    return [];
  }

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const result = await db
    .select({
      date: sql<string>`DATE(${affiliateClicks.clickedAt})`.as('date'),
      totalClicks: sql<number>`COUNT(*)`.as('totalClicks'),
    })
    .from(affiliateClicks)
    .where(sql`${affiliateClicks.clickedAt} >= ${startDate}`)
    .groupBy(sql`DATE(${affiliateClicks.clickedAt})`)
    .orderBy(sql`date ASC`);

  return result;
}

/**
 * Get total click count
 */
export async function getTotalClickCount(): Promise<number> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get count: database not available");
    return 0;
  }

  const result = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(affiliateClicks);

  return result[0]?.count ?? 0;
}

// ============================================
// Coffee Review Functions (with Moderation)
// ============================================

/**
 * Create a new review (always starts as pending)
 * Supports both anonymous (userId = null) and logged-in users
 */
export async function createCoffeeReview(review: InsertCoffeeReview): Promise<CoffeeReview | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot save review: database not available");
    return null;
  }

  try {
    // For anonymous users, always create a new review (no duplicate check)
    // For logged-in users, check if they already have a review for this coffee
    if (review.userId !== null && review.userId !== undefined) {
      const existing = await db
        .select()
        .from(coffeeReviews)
        .where(and(
          eq(coffeeReviews.coffeeId, review.coffeeId),
          sql`${coffeeReviews.userId} = ${review.userId}`
        ))
        .limit(1);

      if (existing.length > 0) {
        // Update existing review and reset to pending
        await db
          .update(coffeeReviews)
          .set({
            rating: review.rating,
            reviewText: review.reviewText,
            userName: review.userName,
            status: 'pending', // Reset to pending on update
            adminNote: null,
          })
          .where(eq(coffeeReviews.id, existing[0].id));
        
        // Return updated review
        const updated = await db
          .select()
          .from(coffeeReviews)
          .where(eq(coffeeReviews.id, existing[0].id))
          .limit(1);
        return updated[0] || null;
      }
    }
    
    // Insert new review (for anonymous or first-time logged-in users)
    const result = await db.insert(coffeeReviews).values({
      ...review,
      userId: review.userId ?? null,
      status: 'pending',
    });
    
    // Get the inserted review
    const inserted = await db
      .select()
      .from(coffeeReviews)
      .where(eq(coffeeReviews.id, Number(result[0].insertId)))
      .limit(1);
    return inserted[0] || null;
  } catch (error) {
    console.error("[Database] Failed to save review:", error);
    throw error;
  }
}

/**
 * Get all APPROVED reviews for a specific coffee (public)
 */
export async function getApprovedReviewsForCoffee(coffeeId: string): Promise<CoffeeReview[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get reviews: database not available");
    return [];
  }

  return await db
    .select()
    .from(coffeeReviews)
    .where(and(
      eq(coffeeReviews.coffeeId, coffeeId),
      eq(coffeeReviews.status, 'approved')
    ))
    .orderBy(desc(coffeeReviews.createdAt));
}

/**
 * Get average rating for a specific coffee (only approved reviews)
 */
export async function getAverageRatingForCoffee(coffeeId: string): Promise<{ average: number; count: number }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get rating: database not available");
    return { average: 0, count: 0 };
  }

  const result = await db
    .select({
      average: sql<number>`AVG(${coffeeReviews.rating})`.as('average'),
      count: sql<number>`COUNT(*)`.as('count'),
    })
    .from(coffeeReviews)
    .where(and(
      eq(coffeeReviews.coffeeId, coffeeId),
      eq(coffeeReviews.status, 'approved')
    ));

  return {
    average: result[0]?.average ?? 0,
    count: result[0]?.count ?? 0,
  };
}

/**
 * Get average ratings for multiple coffees at once (only approved reviews)
 */
export async function getAverageRatingsForCoffees(coffeeIds: string[]): Promise<Map<string, { average: number; count: number }>> {
  const db = await getDb();
  if (!db || coffeeIds.length === 0) {
    return new Map();
  }

  const result = await db
    .select({
      coffeeId: coffeeReviews.coffeeId,
      average: sql<number>`AVG(${coffeeReviews.rating})`.as('average'),
      count: sql<number>`COUNT(*)`.as('count'),
    })
    .from(coffeeReviews)
    .where(and(
      sql`${coffeeReviews.coffeeId} IN (${sql.join(coffeeIds.map(id => sql`${id}`), sql`, `)})`,
      eq(coffeeReviews.status, 'approved')
    ))
    .groupBy(coffeeReviews.coffeeId);

  const ratingsMap = new Map<string, { average: number; count: number }>();
  for (const row of result) {
    ratingsMap.set(row.coffeeId, {
      average: row.average ?? 0,
      count: row.count ?? 0,
    });
  }

  return ratingsMap;
}

/**
 * Get user's own review for a specific coffee (any status)
 */
export async function getUserReviewForCoffee(userId: number | null, coffeeId: string): Promise<CoffeeReview | null> {
  const db = await getDb();
  if (!db || userId === null) {
    console.warn("[Database] Cannot get user review: database not available or no user");
    return null;
  }

  const result = await db
    .select()
    .from(coffeeReviews)
    .where(and(
      eq(coffeeReviews.coffeeId, coffeeId),
      sql`${coffeeReviews.userId} = ${userId}`
    ))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

/**
 * Delete a review (user can only delete their own - not used for anonymous)
 */
export async function deleteReview(reviewId: number, userId: number | null): Promise<boolean> {
  const db = await getDb();
  if (!db || userId === null) {
    console.warn("[Database] Cannot delete review: database not available or anonymous user");
    return false;
  }

  try {
    await db
      .delete(coffeeReviews)
      .where(and(
        eq(coffeeReviews.id, reviewId),
        sql`${coffeeReviews.userId} = ${userId}`
      ));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete review:", error);
    return false;
  }
}

// ============================================
// Admin Moderation Functions
// ============================================

/**
 * Get all pending reviews (admin only)
 */
export async function getPendingReviews(): Promise<CoffeeReview[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get pending reviews: database not available");
    return [];
  }

  return await db
    .select()
    .from(coffeeReviews)
    .where(eq(coffeeReviews.status, 'pending'))
    .orderBy(desc(coffeeReviews.createdAt));
}

/**
 * Get all reviews with any status (admin only)
 */
export async function getAllReviews(limit: number = 100): Promise<CoffeeReview[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get reviews: database not available");
    return [];
  }

  return await db
    .select()
    .from(coffeeReviews)
    .orderBy(desc(coffeeReviews.createdAt))
    .limit(limit);
}

/**
 * Approve a review (admin only)
 */
export async function approveReview(reviewId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot approve review: database not available");
    return false;
  }

  try {
    await db
      .update(coffeeReviews)
      .set({ status: 'approved', adminNote: null })
      .where(eq(coffeeReviews.id, reviewId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to approve review:", error);
    return false;
  }
}

/**
 * Reject a review (admin only)
 */
export async function rejectReview(reviewId: number, adminNote?: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot reject review: database not available");
    return false;
  }

  try {
    await db
      .update(coffeeReviews)
      .set({ 
        status: 'rejected', 
        adminNote: adminNote || null 
      })
      .where(eq(coffeeReviews.id, reviewId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to reject review:", error);
    return false;
  }
}

/**
 * Delete a review (admin only - can delete any review)
 */
export async function adminDeleteReview(reviewId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot delete review: database not available");
    return false;
  }

  try {
    await db
      .delete(coffeeReviews)
      .where(eq(coffeeReviews.id, reviewId));
    return true;
  } catch (error) {
    console.error("[Database] Failed to delete review:", error);
    return false;
  }
}

/**
 * Get review statistics (admin only)
 */
export async function getReviewStats(): Promise<{ pending: number; approved: number; rejected: number; total: number }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get review stats: database not available");
    return { pending: 0, approved: 0, rejected: 0, total: 0 };
  }

  const result = await db
    .select({
      status: coffeeReviews.status,
      count: sql<number>`COUNT(*)`.as('count'),
    })
    .from(coffeeReviews)
    .groupBy(coffeeReviews.status);

  const stats = { pending: 0, approved: 0, rejected: 0, total: 0 };
  for (const row of result) {
    if (row.status === 'pending') stats.pending = row.count;
    else if (row.status === 'approved') stats.approved = row.count;
    else if (row.status === 'rejected') stats.rejected = row.count;
    stats.total += row.count;
  }

  return stats;
}
