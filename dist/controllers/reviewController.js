"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getApiStatus = exports.getDashboardStats = exports.updateReviewStatus = exports.getHostawayReviews = void 0;
const reviewService_1 = require("../services/reviewService");
const validation_1 = require("../utils/validation");
const helpers_1 = require("../utils/helpers");
const apiClient_1 = require("../utils/apiClient"); // Add this import
const reviewService = new reviewService_1.ReviewService();
const getHostawayReviews = async (req, res) => {
    try {
        console.log('Fetching Hostaway reviews...');
        const { error, value } = validation_1.reviewFiltersSchema.validate(req.query);
        if (error) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid filter parameters',
                details: error.details
            });
        }
        const filters = value;
        const rawReviews = await reviewService.getReviewsFromHostaway();
        let normalizedReviews = reviewService.normalizeReviews(rawReviews);
        // Apply filters if provided - FIXED: Use type assertion
        if (filters.listingName) {
            normalizedReviews = normalizedReviews.filter(review => review.listingName.toLowerCase().includes(filters.listingName.toLowerCase()));
        }
        if (filters.channel) {
            normalizedReviews = normalizedReviews.filter(review => review.channel === filters.channel);
        }
        if (filters.minRating) {
            normalizedReviews = normalizedReviews.filter(review => review.overallRating >= filters.minRating);
        }
        if (filters.isApproved !== undefined) {
            normalizedReviews = normalizedReviews.filter(review => review.isApproved === filters.isApproved);
        }
        res.json((0, helpers_1.formatReviewResponse)(normalizedReviews));
    }
    catch (error) { // FIXED: Specify error type
        console.error('Error in getHostawayReviews:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch reviews',
            error: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
        });
    }
};
exports.getHostawayReviews = getHostawayReviews;
const updateReviewStatus = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const { error, value } = validation_1.reviewStatusSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid request body',
                details: error.details
            });
        }
        const { isApproved } = value;
        console.log(`Updating review ${reviewId} status to:`, isApproved);
        res.json({
            status: 'success',
            message: `Review ${reviewId} ${isApproved ? 'approved' : 'rejected'}`,
            data: {
                reviewId: parseInt(reviewId),
                isApproved,
                updatedAt: new Date().toISOString()
            }
        });
    }
    catch (error) { // FIXED: Specify error type
        console.error('Error in updateReviewStatus:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to update review status'
        });
    }
};
exports.updateReviewStatus = updateReviewStatus;
const getDashboardStats = async (req, res) => {
    try {
        const rawReviews = await reviewService.getReviewsFromHostaway();
        const normalizedReviews = reviewService.normalizeReviews(rawReviews);
        const stats = reviewService.getDashboardStats(normalizedReviews);
        res.json({
            status: 'success',
            data: stats
        });
    }
    catch (error) { // FIXED: Specify error type
        console.error('Error in getDashboardStats:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch dashboard statistics'
        });
    }
};
exports.getDashboardStats = getDashboardStats;
const getApiStatus = async (req, res) => {
    try {
        const testResponse = await apiClient_1.hostawayApi.get('/reviews', {
            params: {
                accountId: process.env.HOSTAWAY_ACCOUNT_ID
            },
            timeout: 10000
        });
        res.json({
            status: 'success',
            data: {
                hostaway: {
                    connected: true,
                    status: testResponse.data.status,
                    message: 'Successfully connected to Hostaway API',
                    reviewsCount: testResponse.data.result?.length || 0
                },
                credentials: {
                    accountId: process.env.HOSTAWAY_ACCOUNT_ID,
                    apiKey: process.env.HOSTAWAY_API_KEY ? '✅ Set' : '❌ Missing'
                }
            }
        });
    }
    catch (error) {
        res.json({
            status: 'success',
            data: {
                hostaway: {
                    connected: false,
                    error: error.message,
                    message: 'Failed to connect to Hostaway API - using mock data'
                },
                credentials: {
                    accountId: process.env.HOSTAWAY_ACCOUNT_ID,
                    apiKey: process.env.HOSTAWAY_API_KEY ? '✅ Set' : '❌ Missing'
                }
            }
        });
    }
};
exports.getApiStatus = getApiStatus;
//# sourceMappingURL=reviewController.js.map