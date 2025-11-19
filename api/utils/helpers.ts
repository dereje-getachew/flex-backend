import { HostawayReview, NormalizedReview } from '../types/hostaway';

export const calculateOverallRating = (categories: { rating: number }[]): number => {
  if (!categories.length) return 0;
  const total = categories.reduce((sum, category) => sum + category.rating, 0);
  return total / categories.length;
};

export const determineChannel = (listingName: string): string => {
  const name = listingName.toLowerCase();
  if (name.includes('airbnb')) return 'airbnb';
  if (name.includes('booking')) return 'booking.com';
  if (name.includes('vrbo')) return 'vrbo';
  return 'direct';
};

export const formatReviewResponse = (reviews: NormalizedReview[]) => {
  return {
    status: 'success',
    data: reviews,
    total: reviews.length,
    timestamp: new Date().toISOString()
  };
};