"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatReviewResponse = exports.determineChannel = exports.calculateOverallRating = void 0;
const calculateOverallRating = (categories) => {
    if (!categories.length)
        return 0;
    const total = categories.reduce((sum, category) => sum + category.rating, 0);
    return total / categories.length;
};
exports.calculateOverallRating = calculateOverallRating;
const determineChannel = (listingName) => {
    const name = listingName.toLowerCase();
    if (name.includes('airbnb'))
        return 'airbnb';
    if (name.includes('booking'))
        return 'booking.com';
    if (name.includes('vrbo'))
        return 'vrbo';
    return 'direct';
};
exports.determineChannel = determineChannel;
const formatReviewResponse = (reviews) => {
    return {
        status: 'success',
        data: reviews,
        total: reviews.length,
        timestamp: new Date().toISOString()
    };
};
exports.formatReviewResponse = formatReviewResponse;
//# sourceMappingURL=helpers.js.map