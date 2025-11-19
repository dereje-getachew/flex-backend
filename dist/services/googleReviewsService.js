"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleReviewsService = void 0;
const axios_1 = __importDefault(require("axios"));
class GoogleReviewsService {
    constructor() {
        this.apiKey = null;
        this.isConfigured = false;
        this.initializeService();
    }
    initializeService() {
        this.apiKey = process.env.GOOGLE_PLACES_API_KEY || null;
        this.isConfigured = !!this.apiKey;
        if (!this.isConfigured) {
            console.warn('Google Places API not configured. Required: GOOGLE_PLACES_API_KEY environment variable');
        }
    }
    getIntegrationResearch() {
        const research = {
            status: 'mock_data',
            message: 'Google Reviews integration research findings',
            data: null,
            requirements: [
                'Google Cloud Project with billing enabled',
                'Places API enabled in Google Cloud Console',
                'Valid API key with Places API restrictions',
                'Place IDs for each Flex Living property',
                'Proper API usage limits and quota management'
            ],
            limitations: [
                'API costs: ~$32 per 1000 requests (as of 2024)',
                'Rate limits: 1000 requests per day for free, then usage-based pricing',
                'Review data is owned by Google - cannot modify or delete',
                'Limited to 5 reviews per request without additional permissions',
                'Requires proper attribution to Google',
                'Cannot filter reviews by date range via API',
                'Review moderation happens on Google\'s platform'
            ],
            implementationNotes: [
                'Each property needs a unique Google Place ID',
                'Place IDs can be obtained via Places Autocomplete or Place Search',
                'Reviews are returned in Google\'s format - needs normalization',
                'Consider caching reviews to reduce API calls',
                'Implement error handling for quota exceeded scenarios',
                'Need to handle different review languages and character sets'
            ]
        };
        return research;
    }
    async getGoogleReviews(placeId) {
        if (!this.isConfigured) {
            return this.getMockGoogleReviews(placeId);
        }
        try {
            console.log(`Fetching Google Reviews for place: ${placeId}`);
            const response = await axios_1.default.get('https://maps.googleapis.com/maps/api/place/details/json', {
                params: {
                    place_id: placeId,
                    fields: 'name,rating,user_ratings_total,reviews',
                    key: this.apiKey,
                    language: 'en'
                },
                timeout: 10000
            });
            if (response.data.status === 'OK' && response.data.result) {
                const placeData = response.data.result;
                return {
                    status: 'success',
                    message: 'Successfully fetched Google Reviews',
                    data: {
                        place_id: placeId,
                        name: placeData.name,
                        rating: placeData.rating,
                        user_ratings_total: placeData.user_ratings_total,
                        reviews: placeData.reviews || []
                    },
                    requirements: [],
                    limitations: [],
                    implementationNotes: []
                };
            }
            else {
                console.warn('Google Places API returned error:', response.data.status);
                return this.getMockGoogleReviews(placeId);
            }
        }
        catch (error) {
            console.error('Error fetching Google Reviews:', error);
            return this.getMockGoogleReviews(placeId);
        }
    }
    getMockGoogleReviews(placeId) {
        const mockReviews = [
            {
                author_name: 'Sarah Johnson',
                rating: 5,
                relative_time_description: '2 months ago',
                text: 'Amazing stay! The property was clean, modern, and in a great location. The Flex Living team was very responsive to all our needs.',
                time: Math.floor(Date.now() / 1000) - (60 * 24 * 60 * 60), // 2 months ago
                profile_photo_url: 'https://via.placeholder.com/50'
            },
            {
                author_name: 'Mike Chen',
                rating: 4,
                relative_time_description: '3 months ago',
                text: 'Great value for the location. Clean and comfortable. The check-in process was smooth and the host was very helpful.',
                time: Math.floor(Date.now() / 1000) - (90 * 24 * 60 * 60), // 3 months ago
            },
            {
                author_name: 'Emma Rodriguez',
                rating: 5,
                relative_time_description: '1 month ago',
                text: 'Absolutely loved our stay! The attention to detail was impressive. Would definitely book again with Flex Living.',
                time: Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60), // 1 month ago
            },
            {
                author_name: 'David Kim',
                rating: 4,
                relative_time_description: '4 months ago',
                text: 'Good experience overall. The property was as described and the location was convenient. Minor issues were quickly resolved.',
                time: Math.floor(Date.now() / 1000) - (120 * 24 * 60 * 60), // 4 months ago
            },
            {
                author_name: 'Lisa Thompson',
                rating: 5,
                relative_time_description: '2 weeks ago',
                text: 'Exceptional service! From booking to checkout, everything was perfect. The property exceeded our expectations.',
                time: Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60), // 2 weeks ago
            }
        ];
        return {
            status: 'mock_data',
            message: 'Using mock Google Reviews data (real integration requires Google Places API configuration)',
            data: {
                place_id: placeId,
                name: 'Flex Living Luxury Apartment',
                rating: 4.6,
                user_ratings_total: 127,
                reviews: mockReviews
            },
            requirements: [
                'GOOGLE_PLACES_API_KEY environment variable required for real integration',
                'Valid Google Place ID for each property',
                'Google Cloud Project with billing enabled'
            ],
            limitations: [
                'Currently using mock data - real integration not configured',
                'API costs apply for production usage',
                'Rate limits and quotas need management'
            ],
            implementationNotes: [
                'To enable real integration: set GOOGLE_PLACES_API_KEY in .env file',
                'Obtain Place IDs for all Flex Living properties',
                'Implement caching to reduce API costs',
                'Add error handling for API limitations'
            ]
        };
    }
    async findPlaceId(propertyName) {
        if (!this.isConfigured) {
            console.warn('Google Places API not configured for place search');
            return null;
        }
        try {
            const response = await axios_1.default.get('https://maps.googleapis.com/maps/api/place/findplacefromtext/json', {
                params: {
                    input: propertyName + ' Flex Living',
                    inputtype: 'textquery',
                    fields: 'place_id,name',
                    key: this.apiKey
                }
            });
            if (response.data.status === 'OK' && response.data.candidates.length > 0) {
                return response.data.candidates[0];
            }
        }
        catch (error) {
            console.error('Error searching for place:', error);
        }
        return null;
    }
    getConfigurationStatus() {
        return {
            isConfigured: this.isConfigured,
            missingRequirements: this.isConfigured ? [] : ['GOOGLE_PLACES_API_KEY environment variable'],
            estimatedCosts: {
                per1000Requests: 32,
                freeQuota: 1000,
                additionalNotes: 'Prices may vary based on Google Cloud pricing updates'
            }
        };
    }
}
exports.GoogleReviewsService = GoogleReviewsService;
//# sourceMappingURL=googleReviewsService.js.map