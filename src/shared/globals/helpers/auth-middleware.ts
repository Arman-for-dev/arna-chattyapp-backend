import { NextFunction, Request, Response } from 'express';
import Jwt from 'jsonwebtoken';
import { config } from '@root/config';
import { UnAuthorizedError } from './error-handler';
import { ANAuthPayload } from '@auth/interfaces/auth.interface';

class AuthMiddleware {
  public verifyUser(req: Request, res: Response, next: NextFunction): void {
    if (!req.session?.jwt) {
      throw new UnAuthorizedError('Token is not available, Please login again');
    }
    try {
      const payload: ANAuthPayload = Jwt.verify(
        req.session?.jwt,
        config.JWT_TOKEN!
      ) as ANAuthPayload;
      req.currentUser = payload;
    } catch (error) {
      throw new UnAuthorizedError('Token is not available, Please login again');
    }
    next();
  }

  public checkAuthentication(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    if (!req.currentUser) {
      throw new UnAuthorizedError('Authentication is required to access route');
    }
    next();
  }
}

export const authMiddleware: AuthMiddleware = new AuthMiddleware();
