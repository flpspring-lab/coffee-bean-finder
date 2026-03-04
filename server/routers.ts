import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, adminProcedure, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { 
  recordAffiliateClick, 
  getClickStatsByCoffee, 
  getClickStatsByPeriod, 
  getAllAffiliateClicks,
  getTotalClickCount,
  createCoffeeReview,
  getApprovedReviewsForCoffee,
  getAverageRatingForCoffee,
  getAverageRatingsForCoffees,
  getUserReviewForCoffee,
  deleteReview,
  getPendingReviews,
  getAllReviews,
  approveReview,
  rejectReview,
  adminDeleteReview,
  getReviewStats,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Affiliate Click Tracking
  tracking: router({
    // Public: Record a click (called from frontend when user clicks affiliate link)
    recordClick: publicProcedure
      .input(z.object({
        coffeeId: z.string(),
        coffeeName: z.string(),
        affiliateUrl: z.string(),
        quizAnswers: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await recordAffiliateClick({
          coffeeId: input.coffeeId,
          coffeeName: input.coffeeName,
          affiliateUrl: input.affiliateUrl,
          quizAnswers: input.quizAnswers,
          userAgent: ctx.req.headers['user-agent'] || null,
          referrer: ctx.req.headers['referer'] || null,
        });
        return { success: true };
      }),

    // Admin only: Get statistics by coffee
    getStatsByCoffee: adminProcedure.query(async () => {
      return await getClickStatsByCoffee();
    }),

    // Admin only: Get statistics by time period
    getStatsByPeriod: adminProcedure
      .input(z.object({
        days: z.number().min(1).max(365).default(30),
      }))
      .query(async ({ input }) => {
        return await getClickStatsByPeriod(input.days);
      }),

    // Admin only: Get recent clicks
    getRecentClicks: adminProcedure
      .input(z.object({
        limit: z.number().min(1).max(500).default(100),
      }))
      .query(async ({ input }) => {
        return await getAllAffiliateClicks(input.limit);
      }),

    // Admin only: Get total click count
    getTotalClicks: adminProcedure.query(async () => {
      return await getTotalClickCount();
    }),
  }),

  // Coffee Reviews (with Moderation)
  reviews: router({
    // Public: Get approved reviews for a coffee
    getApprovedReviews: publicProcedure
      .input(z.object({
        coffeeId: z.string(),
      }))
      .query(async ({ input }) => {
        return await getApprovedReviewsForCoffee(input.coffeeId);
      }),

    // Public: Get average rating for a coffee
    getAverageRating: publicProcedure
      .input(z.object({
        coffeeId: z.string(),
      }))
      .query(async ({ input }) => {
        return await getAverageRatingForCoffee(input.coffeeId);
      }),

    // Public: Get average ratings for multiple coffees
    getAverageRatings: publicProcedure
      .input(z.object({
        coffeeIds: z.array(z.string()),
      }))
      .query(async ({ input }) => {
        const ratingsMap = await getAverageRatingsForCoffees(input.coffeeIds);
        // Convert Map to object for JSON serialization
        const result: Record<string, { average: number; count: number }> = {};
        ratingsMap.forEach((value, key) => {
          result[key] = value;
        });
        return result;
      }),

    // Public: Submit a review (works for both anonymous and logged-in users)
    submitReview: publicProcedure
      .input(z.object({
        coffeeId: z.string(),
        coffeeName: z.string(),
        rating: z.number().min(1).max(5),
        reviewText: z.string().max(1000).optional(),
        userName: z.string().max(100).optional(), // For anonymous users
      }))
      .mutation(async ({ input, ctx }) => {
        const review = await createCoffeeReview({
          coffeeId: input.coffeeId,
          coffeeName: input.coffeeName,
          userId: ctx.user?.id ?? null, // null for anonymous users
          userName: ctx.user?.name || input.userName || 'Anonym',
          rating: input.rating,
          reviewText: input.reviewText || null,
        });
        return { 
          success: true, 
          review,
          message: 'Deine Bewertung wurde eingereicht und wartet auf Freigabe.' 
        };
      }),

    // Protected: Get user's own review for a coffee
    getUserReview: protectedProcedure
      .input(z.object({
        coffeeId: z.string(),
      }))
      .query(async ({ input, ctx }) => {
        return await getUserReviewForCoffee(ctx.user.id, input.coffeeId);
      }),

    // Protected: Delete user's own review
    deleteOwnReview: protectedProcedure
      .input(z.object({
        reviewId: z.number(),
      }))
      .mutation(async ({ input, ctx }) => {
        const success = await deleteReview(input.reviewId, ctx.user.id);
        return { success };
      }),

    // Admin only: Get all pending reviews
    getPendingReviews: adminProcedure.query(async () => {
      return await getPendingReviews();
    }),

    // Admin only: Get all reviews (any status)
    getAllReviews: adminProcedure
      .input(z.object({
        limit: z.number().min(1).max(500).default(100),
      }))
      .query(async ({ input }) => {
        return await getAllReviews(input.limit);
      }),

    // Admin only: Get review statistics
    getStats: adminProcedure.query(async () => {
      return await getReviewStats();
    }),

    // Admin only: Approve a review
    approveReview: adminProcedure
      .input(z.object({
        reviewId: z.number(),
      }))
      .mutation(async ({ input }) => {
        const success = await approveReview(input.reviewId);
        return { success };
      }),

    // Admin only: Reject a review
    rejectReview: adminProcedure
      .input(z.object({
        reviewId: z.number(),
        adminNote: z.string().max(500).optional(),
      }))
      .mutation(async ({ input }) => {
        const success = await rejectReview(input.reviewId, input.adminNote);
        return { success };
      }),

    // Admin only: Delete any review
    adminDeleteReview: adminProcedure
      .input(z.object({
        reviewId: z.number(),
      }))
      .mutation(async ({ input }) => {
        const success = await adminDeleteReview(input.reviewId);
        return { success };
      }),
  }),
});

export type AppRouter = typeof appRouter;
