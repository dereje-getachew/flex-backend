import { HostawayReview, NormalizedReview } from '../types/hostaway';
export declare class ReviewService {
    getReviewsFromHostaway(): Promise<HostawayReview[]>;
    private getProvidedMockData;
    normalizeReviews(reviews: HostawayReview[]): NormalizedReview[];
    private determineChannel;
    getDashboardStats(reviews: NormalizedReview[]): {
        totalReviews: number;
        averageRating: number;
        approvalRate: number;
        approvedReviews: number;
        channelDistribution: Record<string, number>;
    };
}
//# sourceMappingURL=reviewService.d.ts.map