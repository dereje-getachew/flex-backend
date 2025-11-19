"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGoogleIntegrationStatus = exports.searchGooglePlace = exports.getGoogleReviewsForProperty = exports.getGoogleReviewsResearch = void 0;
const googleReviewsService_1 = require("../services/googleReviewsService");
const googleService = new googleReviewsService_1.GoogleReviewsService();
const getGoogleReviewsResearch = async (req, res) => {
    try {
        const research = googleService.getIntegrationResearch();
        res.json({
            status: 'success',
            data: research,
            configuration: googleService.getConfigurationStatus()
        });
    }
    catch (error) {
        console.error('Error in getGoogleReviewsResearch:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch Google Reviews research'
        });
    }
};
exports.getGoogleReviewsResearch = getGoogleReviewsResearch;
const getGoogleReviewsForProperty = async (req, res) => {
    try {
        const { placeId } = req.params;
        if (!placeId) {
            return res.status(400).json({
                status: 'error',
                message: 'Place ID is required'
            });
        }
        const result = await googleService.getGoogleReviews(placeId);
        res.json({
            status: 'success',
            data: result
        });
    }
    catch (error) {
        console.error('Error in getGoogleReviewsForProperty:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch Google Reviews'
        });
    }
};
exports.getGoogleReviewsForProperty = getGoogleReviewsForProperty;
const searchGooglePlace = async (req, res) => {
    try {
        const { propertyName } = req.query;
        if (!propertyName || typeof propertyName !== 'string') {
            return res.status(400).json({
                status: 'error',
                message: 'Property name is required'
            });
        }
        const placeInfo = await googleService.findPlaceId(propertyName);
        res.json({
            status: 'success',
            data: {
                propertyName,
                placeInfo: placeInfo || null,
                configuration: googleService.getConfigurationStatus()
            }
        });
    }
    catch (error) {
        console.error('Error in searchGooglePlace:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to search for Google Place'
        });
    }
};
exports.searchGooglePlace = searchGooglePlace;
const getGoogleIntegrationStatus = async (req, res) => {
    try {
        const status = googleService.getConfigurationStatus();
        res.json({
            status: 'success',
            data: status
        });
    }
    catch (error) {
        console.error('Error in getGoogleIntegrationStatus:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to get Google integration status'
        });
    }
};
exports.getGoogleIntegrationStatus = getGoogleIntegrationStatus;
//# sourceMappingURL=googleReviewsController.js.map