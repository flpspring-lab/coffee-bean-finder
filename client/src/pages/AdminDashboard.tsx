/**
 * ADMIN DASHBOARD - Affiliate Click Statistics & Review Moderation
 * 
 * Only accessible to admin users (the project owner)
 * Shows click tracking data and allows review moderation
 */

import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { trpc } from '@/lib/trpc';
import { 
  BarChart3, MousePointerClick, TrendingUp, Coffee, Calendar, ExternalLink,
  Star, MessageSquare, CheckCircle, XCircle, Clock, Trash2, AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { de } from 'date-fns/locale';

// Star Rating Display
function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? 'fill-amber-400 text-amber-400'
              : 'fill-transparent text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

// Status Badge
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { icon: typeof Clock; text: string; className: string }> = {
    pending: {
      icon: Clock,
      text: 'Ausstehend',
      className: 'bg-amber-100 text-amber-800',
    },
    approved: {
      icon: CheckCircle,
      text: 'Freigegeben',
      className: 'bg-green-100 text-green-800',
    },
    rejected: {
      icon: XCircle,
      text: 'Abgelehnt',
      className: 'bg-red-100 text-red-800',
    },
  };

  const { icon: Icon, text, className } = config[status] || config.pending;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
      <Icon className="w-3 h-3" />
      {text}
    </span>
  );
}

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [rejectingId, setRejectingId] = useState<number | null>(null);
  const [rejectNote, setRejectNote] = useState('');
  
  // Fetch click statistics
  const { data: totalClicks, isLoading: loadingTotal } = trpc.tracking.getTotalClicks.useQuery();
  const { data: statsByCoffee, isLoading: loadingByCoffee } = trpc.tracking.getStatsByCoffee.useQuery();
  const { data: statsByPeriod, isLoading: loadingByPeriod } = trpc.tracking.getStatsByPeriod.useQuery({ days: 30 });
  const { data: recentClicks, isLoading: loadingRecent } = trpc.tracking.getRecentClicks.useQuery({ limit: 20 });

  // Fetch review statistics
  const { data: reviewStats, isLoading: loadingReviewStats } = trpc.reviews.getStats.useQuery();
  const { data: pendingReviews, isLoading: loadingPending, refetch: refetchPending } = trpc.reviews.getPendingReviews.useQuery();
  const { data: allReviews, isLoading: loadingAllReviews, refetch: refetchAll } = trpc.reviews.getAllReviews.useQuery({ limit: 100 });

  // Mutations
  const approveReview = trpc.reviews.approveReview.useMutation({
    onSuccess: () => {
      refetchPending();
      refetchAll();
    },
  });

  const rejectReview = trpc.reviews.rejectReview.useMutation({
    onSuccess: () => {
      setRejectingId(null);
      setRejectNote('');
      refetchPending();
      refetchAll();
    },
  });

  const deleteReview = trpc.reviews.adminDeleteReview.useMutation({
    onSuccess: () => {
      refetchPending();
      refetchAll();
    },
  });

  const handleApprove = (reviewId: number) => {
    approveReview.mutate({ reviewId });
  };

  const handleReject = (reviewId: number) => {
    rejectReview.mutate({ reviewId, adminNote: rejectNote || undefined });
  };

  const handleDelete = (reviewId: number) => {
    if (confirm('Möchtest du diese Bewertung wirklich löschen?')) {
      deleteReview.mutate({ reviewId });
    }
  };

  const isLoading = loadingTotal || loadingByCoffee || loadingByPeriod || loadingRecent;
  const maxClicks = statsByCoffee?.reduce((max, item) => Math.max(max, item.totalClicks), 0) || 1;

  return (
    <DashboardLayout>
      <div className="p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Affiliate-Statistiken und Bewertungs-Moderation
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="clicks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md">
            <TabsTrigger value="clicks" className="gap-2">
              <MousePointerClick className="w-4 h-4" />
              <span className="hidden sm:inline">Affiliate-Klicks</span>
              <span className="sm:hidden">Klicks</span>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="gap-2">
              <Star className="w-4 h-4" />
              <span className="hidden sm:inline">Bewertungen</span>
              <span className="sm:hidden">Reviews</span>
              {reviewStats && reviewStats.pending > 0 && (
                <span className="ml-1 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {reviewStats.pending}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Affiliate Clicks Tab */}
          <TabsContent value="clicks" className="space-y-6">
            {/* Stats Overview */}
            <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Gesamte Klicks</CardTitle>
                  <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {loadingTotal ? '...' : totalClicks?.toLocaleString('de-DE') || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Alle Zeit</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Produkte</CardTitle>
                  <Coffee className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {loadingByCoffee ? '...' : statsByCoffee?.length || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Mit Klicks</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">30 Tage</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {loadingByPeriod ? '...' : statsByPeriod?.reduce((sum, d) => sum + d.totalClicks, 0).toLocaleString('de-DE') || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Klicks</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Top Produkt</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-lg font-bold truncate">
                    {loadingByCoffee ? '...' : statsByCoffee?.[0]?.coffeeName || '-'}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {loadingByCoffee ? '' : `${statsByCoffee?.[0]?.totalClicks || 0} Klicks`}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Klicks nach Produkt</CardTitle>
                  <CardDescription>Top 8 Produkte</CardDescription>
                </CardHeader>
                <CardContent>
                  {loadingByCoffee ? (
                    <div className="h-64 flex items-center justify-center text-muted-foreground">Laden...</div>
                  ) : statsByCoffee && statsByCoffee.length > 0 ? (
                    <div className="space-y-4">
                      {statsByCoffee.slice(0, 8).map((item, index) => (
                        <div key={item.coffeeId} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="truncate max-w-[200px] font-medium">
                              {index + 1}. {item.coffeeName}
                            </span>
                            <span className="text-muted-foreground">{item.totalClicks}</span>
                          </div>
                          <div className="h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                              style={{ width: `${(item.totalClicks / maxClicks) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
                      <MousePointerClick className="h-12 w-12 mb-4 opacity-50" />
                      <p>Noch keine Klicks</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Klicks über Zeit</CardTitle>
                  <CardDescription>Letzte 30 Tage</CardDescription>
                </CardHeader>
                <CardContent>
                  {loadingByPeriod ? (
                    <div className="h-64 flex items-center justify-center text-muted-foreground">Laden...</div>
                  ) : statsByPeriod && statsByPeriod.length > 0 ? (
                    <div className="h-64 flex items-end gap-1">
                      {statsByPeriod.map((day) => {
                        const maxDayClicks = Math.max(...statsByPeriod.map(d => d.totalClicks), 1);
                        const height = (day.totalClicks / maxDayClicks) * 100;
                        return (
                          <div
                            key={day.date}
                            className="flex-1 bg-gradient-to-t from-amber-400 to-amber-600 rounded-t hover:from-amber-500 hover:to-amber-700 transition-colors cursor-pointer group relative"
                            style={{ height: `${Math.max(height, 4)}%` }}
                            title={`${day.date}: ${day.totalClicks} Klicks`}
                          >
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                              {day.totalClicks}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
                      <Calendar className="h-12 w-12 mb-4 opacity-50" />
                      <p>Keine Daten</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Clicks */}
            <Card>
              <CardHeader>
                <CardTitle>Letzte Klicks</CardTitle>
                <CardDescription>Die 20 neuesten Klicks</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingRecent ? (
                  <div className="h-32 flex items-center justify-center text-muted-foreground">Laden...</div>
                ) : recentClicks && recentClicks.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 font-medium">Produkt</th>
                          <th className="text-left py-3 px-2 font-medium">Zeit</th>
                          <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Quiz</th>
                          <th className="text-left py-3 px-2 font-medium">Link</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentClicks.map((click) => (
                          <tr key={click.id} className="border-b last:border-0 hover:bg-muted/50">
                            <td className="py-3 px-2 font-medium">{click.coffeeName}</td>
                            <td className="py-3 px-2 text-muted-foreground">
                              {format(new Date(click.clickedAt), 'dd.MM. HH:mm', { locale: de })}
                            </td>
                            <td className="py-3 px-2 hidden md:table-cell">
                              {click.quizAnswers ? (
                                <span className="text-xs bg-muted px-2 py-1 rounded">
                                  {(() => {
                                    try {
                                      const answers = JSON.parse(click.quizAnswers);
                                      return Object.entries(answers)
                                        .filter(([_, v]) => v)
                                        .map(([k, v]) => `${k}: ${v}`)
                                        .join(', ')
                                        .substring(0, 40) + '...';
                                    } catch {
                                      return '-';
                                    }
                                  })()}
                                </span>
                              ) : '-'}
                            </td>
                            <td className="py-3 px-2">
                              <a
                                href={click.affiliateUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline inline-flex items-center gap-1"
                              >
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="h-32 flex items-center justify-center text-muted-foreground">
                    Noch keine Klicks
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            {/* Review Stats */}
            <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ausstehend</CardTitle>
                  <Clock className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-amber-600">
                    {loadingReviewStats ? '...' : reviewStats?.pending || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Zur Prüfung</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Freigegeben</CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {loadingReviewStats ? '...' : reviewStats?.approved || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Öffentlich</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Abgelehnt</CardTitle>
                  <XCircle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    {loadingReviewStats ? '...' : reviewStats?.rejected || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Nicht angezeigt</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Gesamt</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {loadingReviewStats ? '...' : reviewStats?.total || 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Bewertungen</p>
                </CardContent>
              </Card>
            </div>

            {/* Pending Reviews */}
            {pendingReviews && pendingReviews.length > 0 && (
              <Card className="border-amber-200 bg-amber-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-500" />
                    Ausstehende Bewertungen ({pendingReviews.length})
                  </CardTitle>
                  <CardDescription>Diese Bewertungen warten auf deine Freigabe</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {pendingReviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-lg p-4 border space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <p className="font-semibold">{review.coffeeName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <StarDisplay rating={review.rating} />
                            <span className="text-sm text-muted-foreground">
                              von {review.userName || 'Anonym'}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(review.createdAt), 'dd.MM.yyyy HH:mm', { locale: de })}
                        </span>
                      </div>
                      
                      {review.reviewText && (
                        <p className="text-sm bg-muted/50 p-3 rounded">{review.reviewText}</p>
                      )}

                      {rejectingId === review.id ? (
                        <div className="space-y-2">
                          <Textarea
                            placeholder="Grund für Ablehnung (optional)"
                            value={rejectNote}
                            onChange={(e) => setRejectNote(e.target.value)}
                            rows={2}
                          />
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(review.id)}
                              disabled={rejectReview.isPending}
                            >
                              Ablehnen
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setRejectingId(null);
                                setRejectNote('');
                              }}
                            >
                              Abbrechen
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="default"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApprove(review.id)}
                            disabled={approveReview.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Freigeben
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                            onClick={() => setRejectingId(review.id)}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Ablehnen
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-muted-foreground"
                            onClick={() => handleDelete(review.id)}
                            disabled={deleteReview.isPending}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* All Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Alle Bewertungen</CardTitle>
                <CardDescription>Übersicht aller eingereichten Bewertungen</CardDescription>
              </CardHeader>
              <CardContent>
                {loadingAllReviews ? (
                  <div className="h-32 flex items-center justify-center text-muted-foreground">Laden...</div>
                ) : allReviews && allReviews.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2 font-medium">Kaffee</th>
                          <th className="text-left py-3 px-2 font-medium">Bewertung</th>
                          <th className="text-left py-3 px-2 font-medium hidden sm:table-cell">Nutzer</th>
                          <th className="text-left py-3 px-2 font-medium">Status</th>
                          <th className="text-left py-3 px-2 font-medium">Aktionen</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allReviews.map((review) => (
                          <tr key={review.id} className="border-b last:border-0 hover:bg-muted/50">
                            <td className="py-3 px-2">
                              <span className="font-medium truncate block max-w-[150px]">{review.coffeeName}</span>
                              {review.reviewText && (
                                <span className="text-xs text-muted-foreground truncate block max-w-[150px]">
                                  "{review.reviewText.substring(0, 30)}..."
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-2">
                              <StarDisplay rating={review.rating} />
                            </td>
                            <td className="py-3 px-2 hidden sm:table-cell text-muted-foreground">
                              {review.userName || 'Anonym'}
                            </td>
                            <td className="py-3 px-2">
                              <StatusBadge status={review.status} />
                            </td>
                            <td className="py-3 px-2">
                              <div className="flex gap-1">
                                {review.status !== 'approved' && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-8 w-8 p-0 text-green-600"
                                    onClick={() => handleApprove(review.id)}
                                    title="Freigeben"
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </Button>
                                )}
                                {review.status !== 'rejected' && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-8 w-8 p-0 text-red-600"
                                    onClick={() => setRejectingId(review.id)}
                                    title="Ablehnen"
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 text-muted-foreground"
                                  onClick={() => handleDelete(review.id)}
                                  title="Löschen"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="h-32 flex flex-col items-center justify-center text-muted-foreground">
                    <MessageSquare className="h-12 w-12 mb-4 opacity-50" />
                    <p>Noch keine Bewertungen</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
