"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const reviewController_1 = require("./controllers/reviewController");
const googleReviewsController_1 = require("./controllers/googleReviewsController");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin)
            return callback(null, true);
        // Allow all vercel.app domains and localhost
        if (origin.endsWith('.vercel.app') ||
            origin.includes('localhost:3000')) {
            return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
}));
app.use((0, morgan_1.default)(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express_1.default.json());
// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'Reviews Dashboard API',
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development'
    });
});
// Hostaway Reviews Routes
app.get('/api/reviews/hostaway', reviewController_1.getHostawayReviews);
app.get('/api/dashboard/stats', reviewController_1.getDashboardStats);
app.patch('/api/reviews/:reviewId/status', reviewController_1.updateReviewStatus);
// Google Reviews Integration Routes
app.get('/api/google/research', googleReviewsController_1.getGoogleReviewsResearch);
// 404 handler for undefined routes
app.use((req, res, next) => {
    res.status(404).json({
        status: 'error',
        message: `Route ${req.method} ${req.originalUrl} not found`
    });
});
// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Hostaway Reviews API: http://localhost:${PORT}/api/reviews/hostaway`);
    console.log(`🔍 Google Reviews API: http://localhost:${PORT}/api/google/research`);
    console.log(`📈 Stats API: http://localhost:${PORT}/api/dashboard/stats`);
    console.log(` Health: http://localhost:${PORT}/api/health`);
});
//# sourceMappingURL=app.js.map