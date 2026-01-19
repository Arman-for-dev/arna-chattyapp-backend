import { Request, Response } from 'express';
import { UserCache } from '@service/redis/user.cache';
import { ANIAuthDocument } from '@auth/interfaces/auth.interface';
import { ANIUserDocument } from '@user/interfaces/user.interface';
import { userService } from '@service/db/user.service';
import HTTP_STATUS from 'http-status-codes';

const userCache: UserCache = new UserCache();

export class CurrentUser {
  public async read(req: Request, res: Response): Promise<void> {
    let isUser = false;
    let token = null;
    let user = null;

    const cacheUser: ANIUserDocument = (await userCache.getUserFromCache(
      `${req.currentUser!.userId}`
    )) as ANIUserDocument;

    const existingUser: ANIUserDocument = cacheUser
      ? cacheUser
      : await userService.getUserById(`${req.currentUser!.userId}`);

    if (Object.keys(existingUser).length) {
      isUser = true;
      token = req.session?.jwt;
      user = existingUser;
    }

    res.status(HTTP_STATUS.OK).json({ token, isUser, user });
  }
}
