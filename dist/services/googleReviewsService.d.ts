export interface GoogleReview {
    author_name: string;
    rating: number;
    relative_time_description: string;
    text: string;
    time: number;
    profile_photo_url?: string;
}
export interface GooglePlaceDetails {
    place_id: string;
    name: string;
    rating: number;
    user_ratings_total: number;
    reviews: GoogleReview[];
}
export interface GoogleIntegrationResult {
    status: 'success' | 'error' | 'mock_data';
    message: string;
    data: GooglePlaceDetails | null;
    requirements: string[];
    limitations: string[];
    implementationNotes: string[];
}
export declare class GoogleReviewsService {
    private apiKey;
    private isConfigured;
    constructor();
    private initializeService;
    getIntegrationResearch(): GoogleIntegrationResult;
    getGoogleReviews(placeId: string): Promise<GoogleIntegrationResult>;
    private getMockGoogleReviews;
    findPlaceId(propertyName: string): Promise<{
        place_id: string;
        name: string;
    } | null>;
    getConfigurationStatus(): {
        isConfigured: boolean;
        missingRequirements: string[];
        estimatedCosts: {
            per1000Requests: number;
            freeQuota: number;
            additionalNotes: string;
        };
    };
}
//# sourceMappingURL=googleReviewsService.d.ts.map