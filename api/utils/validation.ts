import Joi from 'joi';

export const reviewStatusSchema = Joi.object({
  isApproved: Joi.boolean().required()
});

export const reviewFiltersSchema = Joi.object({
  listingName: Joi.string().optional(),
  channel: Joi.string().valid('airbnb', 'booking.com', 'vrbo', 'direct').optional(),
  minRating: Joi.number().min(0).max(10).optional(),
  isApproved: Joi.boolean().optional()
});