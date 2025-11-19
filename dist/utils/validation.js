"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewFiltersSchema = exports.reviewStatusSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.reviewStatusSchema = joi_1.default.object({
    isApproved: joi_1.default.boolean().required()
});
exports.reviewFiltersSchema = joi_1.default.object({
    listingName: joi_1.default.string().optional(),
    channel: joi_1.default.string().valid('airbnb', 'booking.com', 'vrbo', 'direct').optional(),
    minRating: joi_1.default.number().min(0).max(10).optional(),
    isApproved: joi_1.default.boolean().optional()
});
//# sourceMappingURL=validation.js.map