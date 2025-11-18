export interface HostawayReview {
  id: number;
  type: 'host-to-guest' | 'guest-to-host';
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: ReviewCategory[];
  submittedAt: string;
  guestName: string;
  listingName: string;
}

export interface ReviewCategory {
  category: string;
  rating: number;
}

export interface NormalizedReview {
  id: number;
  type: string;
  status: string;
  overallRating: number;
  publicReview: string;
  categories: {
    cleanliness: number;
    communication: number;
    respect_house_rules: number;
    [key: string]: number;
  };
  submittedAt: string;
  guestName: string;
  listingName: string;
  channel: string;
  isApproved: boolean;
}

export interface ApiResponse<T> {
  status: string;
  result: T[];
}