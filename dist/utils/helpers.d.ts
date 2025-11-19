import { NormalizedReview } from '../types/hostaway';
export declare const calculateOverallRating: (categories: {
    rating: number;
}[]) => number;
export declare const determineChannel: (listingName: string) => string;
export declare const formatReviewResponse: (reviews: NormalizedReview[]) => {
    status: string;
    data: NormalizedReview[];
    total: number;
    timestamp: string;
};
//# sourceMappingURL=helpers.d.ts.map