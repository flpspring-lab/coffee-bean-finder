/**
 * COFFEE RATING COMPONENT
 * 
 * Displays star ratings and allows users to submit reviews
 * Reviews can be submitted by anyone (anonymous or logged in)
 * Only admin can delete reviews - reviews require approval before being visible
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquare, Clock, CheckCircle, XCircle, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

interface CoffeeRatingProps {
  coffeeId: string;
  coffeeName: string;
  compact?: boolean;
}

// Star Rating Display Component
function StarRating({ 
  rating, 
  size = 'md', 
  interactive = false, 
  onRatingChange 
}: { 
  rating: number; 
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}) {
  const [hoverRating, setHoverRating] = useState(0);
  
  const sizeClasses = {
    sm: 'w-3 h-3 sm:w-4 sm:h-4',
    md: 'w-4 h-4 sm:w-5 sm:h-5',
    lg: 'w-5 h-5 sm:w-6 sm:h-6',
  };

  const displayRating = hoverRating || rating;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onRatingChange?.(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
          className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
          aria-label={interactive ? `${star} Sterne vergeben` : undefined}
        >
          <Star
            className={`${sizeClasses[size]} ${
              star <= displayRating
                ? 'fill-amber-400 text-amber-400'
                : 'fill-transparent text-gray-300'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  const config = {
    pending: {
      icon: Clock,
      text: 'Wartet auf Freigabe',
      className: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    approved: {
      icon: CheckCircle,
      text: 'Freigegeben',
      className: 'bg-green-100 text-green-800 border-green-200',
    },
    rejected: {
      icon: XCircle,
      text: 'Abgelehnt',
      className: 'bg-red-100 text-red-800 border-red-200',
    },
  };

  const { icon: Icon, text, className } = config[status];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${className}`}>
      <Icon className="w-3 h-3" />
      {text}
    </span>
  );
}

export function CoffeeRating({ coffeeId, coffeeName, compact = false }: CoffeeRatingProps) {
  const { user, isAuthenticated } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [userName, setUserName] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Fetch average rating
  const { data: ratingData } = trpc.reviews.getAverageRating.useQuery({ coffeeId });
  
  // Fetch user's own review if logged in
  const { data: userReview, refetch: refetchUserReview } = trpc.reviews.getUserReview.useQuery(
    { coffeeId },
    { enabled: isAuthenticated }
  );

  // Fetch approved reviews
  const { data: approvedReviews } = trpc.reviews.getApprovedReviews.useQuery(
    { coffeeId },
    { enabled: !compact }
  );

  // Submit review mutation
  const submitReview = trpc.reviews.submitReview.useMutation({
    onSuccess: () => {
      setSubmitSuccess(true);
      setShowForm(false);
      setNewRating(0);
      setReviewText('');
      setUserName('');
      if (isAuthenticated) {
        refetchUserReview();
      }
      setTimeout(() => setSubmitSuccess(false), 5000);
    },
  });

  const handleSubmit = () => {
    if (newRating === 0) return;
    submitReview.mutate({
      coffeeId,
      coffeeName,
      rating: newRating,
      reviewText: reviewText.trim() || undefined,
      userName: !isAuthenticated ? (userName.trim() || undefined) : undefined,
    });
  };

  const averageRating = ratingData?.average ?? 0;
  const reviewCount = ratingData?.count ?? 0;

  // Compact mode - just show stars and count
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <StarRating rating={Math.round(averageRating)} size="sm" />
        {reviewCount > 0 && (
          <span className="text-xs text-muted-foreground">
            ({averageRating.toFixed(1)}) · {reviewCount} {reviewCount === 1 ? 'Bewertung' : 'Bewertungen'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Rating Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-3">
          <StarRating rating={Math.round(averageRating)} size="lg" />
          <div>
            {reviewCount > 0 ? (
              <>
                <span className="font-semibold text-lg">{averageRating.toFixed(1)}</span>
                <span className="text-muted-foreground text-sm ml-1">
                  ({reviewCount} {reviewCount === 1 ? 'Bewertung' : 'Bewertungen'})
                </span>
              </>
            ) : (
              <span className="text-muted-foreground text-sm">Noch keine Bewertungen</span>
            )}
          </div>
        </div>

        {/* Rate Button - available for everyone */}
        {!showForm && !(isAuthenticated && userReview) && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowForm(true)}
            className="gap-2"
          >
            <Star className="w-4 h-4" />
            Bewerten
          </Button>
        )}
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {submitSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2"
          >
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-sm text-green-800">
              Vielen Dank! Deine Bewertung wurde eingereicht und wartet auf Freigabe.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* User's Own Review Status (only for logged-in users) */}
      {isAuthenticated && userReview && (
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Deine Bewertung</span>
            <StatusBadge status={userReview.status as 'pending' | 'approved' | 'rejected'} />
          </div>
          <div className="flex items-center gap-2">
            <StarRating rating={userReview.rating} size="sm" />
            <span className="text-sm text-muted-foreground">
              am {new Date(userReview.createdAt).toLocaleDateString('de-DE')}
            </span>
          </div>
          {userReview.reviewText && (
            <p className="text-sm text-muted-foreground italic">"{userReview.reviewText}"</p>
          )}
          {userReview.status === 'rejected' && userReview.adminNote && (
            <p className="text-sm text-red-600 mt-2">
              Grund: {userReview.adminNote}
            </p>
          )}
          {userReview.status !== 'pending' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setNewRating(userReview.rating);
                setReviewText(userReview.reviewText || '');
                setShowForm(true);
              }}
              className="mt-2"
            >
              Bewertung aktualisieren
            </Button>
          )}
        </div>
      )}

      {/* Rating Form - available for everyone */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-muted/30 rounded-xl p-4 space-y-4 border border-border"
          >
            <div>
              <label className="block text-sm font-medium mb-2">Deine Bewertung</label>
              <StarRating
                rating={newRating}
                size="lg"
                interactive
                onRatingChange={setNewRating}
              />
            </div>

            {/* Name field for anonymous users */}
            {!isAuthenticated && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Dein Name (optional)
                </label>
                <Input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Anonym"
                  maxLength={100}
                  className="max-w-xs"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">
                Kommentar (optional)
              </label>
              <Textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Erzähl uns von deiner Erfahrung mit diesem Kaffee..."
                maxLength={1000}
                rows={3}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {reviewText.length}/1000 Zeichen
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <Button
                onClick={handleSubmit}
                disabled={newRating === 0 || submitReview.isPending}
                className="flex-1 gap-2"
              >
                {submitReview.isPending ? (
                  <>Wird gesendet...</>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    Bewertung absenden
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setShowForm(false);
                  setNewRating(0);
                  setReviewText('');
                  setUserName('');
                }}
              >
                Abbrechen
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Deine Bewertung wird nach Prüfung veröffentlicht.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Approved Reviews List */}
      {approvedReviews && approvedReviews.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-border">
          <h4 className="text-sm font-semibold flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Kundenbewertungen ({approvedReviews.length})
          </h4>
          <div className="space-y-3">
            {approvedReviews.slice(0, 5).map((review) => (
              <div key={review.id} className="bg-muted/30 rounded-lg p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <StarRating rating={review.rating} size="sm" />
                    <span className="text-sm font-medium">{review.userName || 'Anonym'}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {new Date(review.createdAt).toLocaleDateString('de-DE')}
                  </span>
                </div>
                {review.reviewText && (
                  <p className="text-sm text-muted-foreground">{review.reviewText}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Compact Star Display for use in lists
export function CompactStarRating({ coffeeId }: { coffeeId: string }) {
  const { data: ratingData } = trpc.reviews.getAverageRating.useQuery({ coffeeId });
  
  const averageRating = ratingData?.average ?? 0;
  const reviewCount = ratingData?.count ?? 0;

  if (reviewCount === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      <StarRating rating={Math.round(averageRating)} size="sm" />
      <span className="text-xs text-muted-foreground">
        {averageRating.toFixed(1)} ({reviewCount})
      </span>
    </div>
  );
}
