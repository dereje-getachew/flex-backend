import { Request, Response } from 'express';
export declare const getGoogleReviewsResearch: (req: Request, res: Response) => Promise<void>;
export declare const getGoogleReviewsForProperty: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const searchGooglePlace: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getGoogleIntegrationStatus: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=googleReviewsController.d.ts.map