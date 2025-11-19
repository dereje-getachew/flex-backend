import { Request, Response } from 'express';
import { GoogleReviewsService } from '../services/googleReviewsService';

const googleService = new GoogleReviewsService();

export const getGoogleReviewsResearch = async (req: Request, res: Response) => {
  try {
    const research = googleService.getIntegrationResearch();
    
    res.json({
      status: 'success',
      data: research,
      configuration: googleService.getConfigurationStatus()
    });
  } catch (error) {
    console.error('Error in getGoogleReviewsResearch:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch Google Reviews research'
    });
  }
};

export const getGoogleReviewsForProperty = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error('Error in getGoogleReviewsForProperty:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch Google Reviews'
    });
  }
};

export const searchGooglePlace = async (req: Request, res: Response) => {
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
  } catch (error) {
    console.error('Error in searchGooglePlace:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to search for Google Place'
    });
  }
};

export const getGoogleIntegrationStatus = async (req: Request, res: Response) => {
  try {
    const status = googleService.getConfigurationStatus();
    
    res.json({
      status: 'success',
      data: status
    });
  } catch (error) {
    console.error('Error in getGoogleIntegrationStatus:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to get Google integration status'
    });
  }
};