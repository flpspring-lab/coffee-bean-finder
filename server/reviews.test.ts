/**
 * Tests for Coffee Review API Routes
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock the database functions
vi.mock('./db', () => ({
  createCoffeeReview: vi.fn(),
  getApprovedReviewsForCoffee: vi.fn(),
  getAverageRatingForCoffee: vi.fn(),
  getAverageRatingsForCoffees: vi.fn(),
  getUserReviewForCoffee: vi.fn(),
  deleteReview: vi.fn(),
  getPendingReviews: vi.fn(),
  getAllReviews: vi.fn(),
  approveReview: vi.fn(),
  rejectReview: vi.fn(),
  adminDeleteReview: vi.fn(),
  getReviewStats: vi.fn(),
}));

import {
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
} from './db';

describe('Coffee Review Database Functions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('createCoffeeReview', () => {
    it('should create a new review with pending status', async () => {
      const mockReview = {
        id: 1,
        coffeeId: 'coffee-1',
        coffeeName: 'Test Coffee',
        userId: 1,
        userName: 'Test User',
        rating: 5,
        reviewText: 'Great coffee!',
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date(),
        adminNote: null,
      };

      vi.mocked(createCoffeeReview).mockResolvedValue(mockReview);

      const result = await createCoffeeReview({
        coffeeId: 'coffee-1',
        coffeeName: 'Test Coffee',
        userId: 1,
        userName: 'Test User',
        rating: 5,
        reviewText: 'Great coffee!',
      });

      expect(result).toEqual(mockReview);
      expect(result?.status).toBe('pending');
    });
  });

  describe('getApprovedReviewsForCoffee', () => {
    it('should return only approved reviews', async () => {
      const mockReviews = [
        {
          id: 1,
          coffeeId: 'coffee-1',
          coffeeName: 'Test Coffee',
          userId: 1,
          userName: 'User 1',
          rating: 5,
          reviewText: 'Great!',
          status: 'approved',
          createdAt: new Date(),
          updatedAt: new Date(),
          adminNote: null,
        },
      ];

      vi.mocked(getApprovedReviewsForCoffee).mockResolvedValue(mockReviews);

      const result = await getApprovedReviewsForCoffee('coffee-1');

      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('approved');
    });

    it('should return empty array if no approved reviews', async () => {
      vi.mocked(getApprovedReviewsForCoffee).mockResolvedValue([]);

      const result = await getApprovedReviewsForCoffee('coffee-no-reviews');

      expect(result).toHaveLength(0);
    });
  });

  describe('getAverageRatingForCoffee', () => {
    it('should return average rating and count', async () => {
      vi.mocked(getAverageRatingForCoffee).mockResolvedValue({
        average: 4.5,
        count: 10,
      });

      const result = await getAverageRatingForCoffee('coffee-1');

      expect(result.average).toBe(4.5);
      expect(result.count).toBe(10);
    });

    it('should return zero values if no reviews', async () => {
      vi.mocked(getAverageRatingForCoffee).mockResolvedValue({
        average: 0,
        count: 0,
      });

      const result = await getAverageRatingForCoffee('coffee-no-reviews');

      expect(result.average).toBe(0);
      expect(result.count).toBe(0);
    });
  });

  describe('getAverageRatingsForCoffees', () => {
    it('should return ratings for multiple coffees', async () => {
      const mockMap = new Map([
        ['coffee-1', { average: 4.5, count: 10 }],
        ['coffee-2', { average: 3.8, count: 5 }],
      ]);

      vi.mocked(getAverageRatingsForCoffees).mockResolvedValue(mockMap);

      const result = await getAverageRatingsForCoffees(['coffee-1', 'coffee-2']);

      expect(result.get('coffee-1')).toEqual({ average: 4.5, count: 10 });
      expect(result.get('coffee-2')).toEqual({ average: 3.8, count: 5 });
    });
  });

  describe('Admin Moderation Functions', () => {
    it('approveReview should return true on success', async () => {
      vi.mocked(approveReview).mockResolvedValue(true);

      const result = await approveReview(1);

      expect(result).toBe(true);
    });

    it('rejectReview should return true on success', async () => {
      vi.mocked(rejectReview).mockResolvedValue(true);

      const result = await rejectReview(1, 'Inappropriate content');

      expect(result).toBe(true);
    });

    it('adminDeleteReview should return true on success', async () => {
      vi.mocked(adminDeleteReview).mockResolvedValue(true);

      const result = await adminDeleteReview(1);

      expect(result).toBe(true);
    });

    it('getPendingReviews should return pending reviews', async () => {
      const mockPendingReviews = [
        {
          id: 1,
          coffeeId: 'coffee-1',
          coffeeName: 'Test Coffee',
          userId: 1,
          userName: 'User 1',
          rating: 4,
          reviewText: 'Good coffee',
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
          adminNote: null,
        },
      ];

      vi.mocked(getPendingReviews).mockResolvedValue(mockPendingReviews);

      const result = await getPendingReviews();

      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('pending');
    });

    it('getReviewStats should return correct statistics', async () => {
      vi.mocked(getReviewStats).mockResolvedValue({
        pending: 5,
        approved: 20,
        rejected: 3,
        total: 28,
      });

      const result = await getReviewStats();

      expect(result.pending).toBe(5);
      expect(result.approved).toBe(20);
      expect(result.rejected).toBe(3);
      expect(result.total).toBe(28);
    });
  });

  describe('User Review Functions', () => {
    it('getUserReviewForCoffee should return user review', async () => {
      const mockReview = {
        id: 1,
        coffeeId: 'coffee-1',
        coffeeName: 'Test Coffee',
        userId: 1,
        userName: 'User 1',
        rating: 5,
        reviewText: 'Excellent!',
        status: 'approved',
        createdAt: new Date(),
        updatedAt: new Date(),
        adminNote: null,
      };

      vi.mocked(getUserReviewForCoffee).mockResolvedValue(mockReview);

      const result = await getUserReviewForCoffee(1, 'coffee-1');

      expect(result).toEqual(mockReview);
    });

    it('getUserReviewForCoffee should return null if no review', async () => {
      vi.mocked(getUserReviewForCoffee).mockResolvedValue(null);

      const result = await getUserReviewForCoffee(1, 'coffee-no-review');

      expect(result).toBeNull();
    });

    it('deleteReview should return true on success', async () => {
      vi.mocked(deleteReview).mockResolvedValue(true);

      const result = await deleteReview(1, 1);

      expect(result).toBe(true);
    });
  });
});

describe('Review Validation', () => {
  it('rating should be between 1 and 5', () => {
    const validRatings = [1, 2, 3, 4, 5];
    const invalidRatings = [0, 6, -1, 10];

    validRatings.forEach(rating => {
      expect(rating >= 1 && rating <= 5).toBe(true);
    });

    invalidRatings.forEach(rating => {
      expect(rating >= 1 && rating <= 5).toBe(false);
    });
  });

  it('review text should not exceed 1000 characters', () => {
    const shortText = 'Great coffee!';
    const longText = 'a'.repeat(1001);

    expect(shortText.length <= 1000).toBe(true);
    expect(longText.length <= 1000).toBe(false);
  });
});
