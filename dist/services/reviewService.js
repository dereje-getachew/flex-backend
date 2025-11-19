"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewService = void 0;
const apiClient_1 = require("../utils/apiClient");
class ReviewService {
    async getReviewsFromHostaway() {
        try {
            await apiClient_1.hostawayApi.get('/reviews', {
                params: { accountId: process.env.HOSTAWAY_ACCOUNT_ID }
            });
            return this.getProvidedMockData();
        }
        catch (error) {
            return this.getProvidedMockData();
        }
    }
    getProvidedMockData() {
        return [
            {
                "id": 7453,
                "type": "host-to-guest",
                "status": "published",
                "rating": null,
                "publicReview": "Shane and family are wonderful! Would definitely host again :)",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 10 },
                    { "category": "communication", "rating": 10 },
                    { "category": "respect_house_rules", "rating": 10 }
                ],
                "submittedAt": "2024-01-18 22:45:14",
                "guestName": "Shane Finkelstein",
                "listingName": "2B N1 A - 29 Shoreditch Heights"
            },
            {
                "id": 7454,
                "type": "guest-to-host",
                "status": "published",
                "rating": null,
                "publicReview": "Great location and very clean apartment. The host was extremely responsive.",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 9 },
                    { "category": "communication", "rating": 10 },
                    { "category": "location", "rating": 10 },
                    { "category": "checkin", "rating": 8 }
                ],
                "submittedAt": "2024-01-17 14:30:00",
                "guestName": "Maria Rodriguez",
                "listingName": "Downtown Luxury Suite - Airbnb"
            },
            {
                "id": 7455,
                "type": "guest-to-host",
                "status": "draft",
                "rating": null,
                "publicReview": "The apartment was nice but the WiFi was slow for remote work.",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 8 },
                    { "category": "communication", "rating": 7 },
                    { "category": "amenities", "rating": 6 },
                    { "category": "value", "rating": 8 }
                ],
                "submittedAt": "2024-01-16 11:20:00",
                "guestName": "James Wilson",
                "listingName": "City Center Studio - Booking.com"
            },
            {
                "id": 7456,
                "type": "host-to-guest",
                "status": "published",
                "rating": null,
                "publicReview": "Excellent guests! Very clean and respectful of house rules.",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 10 },
                    { "category": "communication", "rating": 9 },
                    { "category": "respect_house_rules", "rating": 10 }
                ],
                "submittedAt": "2024-01-15 09:45:00",
                "guestName": "Sarah Johnson",
                "listingName": "Beachfront Villa - VRBO"
            },
            {
                "id": 7457,
                "type": "guest-to-host",
                "status": "published",
                "rating": null,
                "publicReview": "Absolutely amazing stay! Perfect location and everything was spotless.",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 10 },
                    { "category": "communication", "rating": 10 },
                    { "category": "location", "rating": 10 },
                    { "category": "accuracy", "rating": 10 }
                ],
                "submittedAt": "2024-01-14 16:15:00",
                "guestName": "David Chen",
                "listingName": "2B N1 A - 29 Shoreditch Heights"
            },
            {
                "id": 7458,
                "type": "guest-to-host",
                "status": "published",
                "rating": null,
                "publicReview": "Good value for the price. Smooth check-in process.",
                "reviewCategory": [
                    { "category": "cleanliness", "rating": 7 },
                    { "category": "communication", "rating": 8 },
                    { "category": "value", "rating": 9 },
                    { "category": "checkin", "rating": 10 }
                ],
                "submittedAt": "2024-01-13 13:10:00",
                "guestName": "Emily Brown",
                "listingName": "Garden View Apartment - Direct"
            }
        ];
    }
    normalizeReviews(reviews) {
        return reviews.map(review => {
            const categories = review.reviewCategory.reduce((acc, category) => {
                acc[category.category] = category.rating;
                return acc;
            }, {});
            const ratings = review.reviewCategory.map(cat => cat.rating);
            const overallRating = ratings.length > 0
                ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
                : 0;
            return {
                id: review.id,
                type: review.type,
                status: review.status,
                overallRating,
                publicReview: review.publicReview,
                categories,
                submittedAt: review.submittedAt,
                guestName: review.guestName,
                listingName: review.listingName,
                channel: this.determineChannel(review.listingName),
                isApproved: review.status === 'published'
            };
        });
    }
    determineChannel(listingName) {
        const name = listingName.toLowerCase();
        if (name.includes('airbnb'))
            return 'airbnb';
        if (name.includes('booking'))
            return 'booking.com';
        if (name.includes('vrbo'))
            return 'vrbo';
        return 'direct';
    }
    getDashboardStats(reviews) {
        const totalReviews = reviews.length;
        const averageRating = totalReviews > 0
            ? reviews.reduce((sum, review) => sum + review.overallRating, 0) / totalReviews
            : 0;
        const approvedReviews = reviews.filter(review => review.isApproved).length;
        const approvalRate = totalReviews > 0 ? (approvedReviews / totalReviews) * 100 : 0;
        const channelDistribution = reviews.reduce((acc, review) => {
            acc[review.channel] = (acc[review.channel] || 0) + 1;
            return acc;
        }, {});
        return {
            totalReviews,
            averageRating: parseFloat(averageRating.toFixed(1)),
            approvalRate: parseFloat(approvalRate.toFixed(1)),
            approvedReviews,
            channelDistribution
        };
    }
}
exports.ReviewService = ReviewService;
//# sourceMappingURL=reviewService.js.map