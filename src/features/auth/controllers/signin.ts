import { Request, Response } from 'express';
import { config } from '@root/config';
import Jwt from 'jsonwebtoken';
import { JoiValidationError } from '@global/decorators/joi-validation.decorator';
import { loginSchema } from '@auth/schemes/signin';
import { ANIAuthDocument } from '@auth/interfaces/auth.interface';
import { authService } from '@service/db/auth.service';
import { BadRequestError } from '@global/helpers/error-handler';
import HTTP_STATUS from 'http-status-codes';
import { ANIUserDocument } from '@user/interfaces/user.interface';
import { userService } from '@service/db/user.service';

export class SignIn {
  @JoiValidationError(loginSchema)
  public async read(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body;

    const userExist: ANIAuthDocument =
      await authService.getUserByUsername(username);
    if (!userExist) {
      throw new BadRequestError('Username not found!');
    }

    const passwordMatch: boolean = await userExist.comparePassword(password);
    if (!passwordMatch) {
      throw new BadRequestError('Password not match!');
    }

    const user: ANIUserDocument = await userService.getUserByAuthId(
      `${userExist._id}`
    );

    const userJwt: string = Jwt.sign(
      {
        userId: userExist._id,
        uId: userExist.uId,
        email: userExist.email,
        username: userExist.username,
        avatarColor: userExist.avatarColor
      },
      config.JWT_TOKEN!
    );
    req.session = { jwt: userJwt };
    const userDocument: ANIUserDocument = {
      ...user,
      authId: userExist!._id,
      username: userExist!.username,
      email: userExist!.email,
      avatarColor: userExist!.avatarColor,
      uId: userExist!.uId,
      createdAt: userExist!.createdAt
    } as ANIUserDocument;

    res.status(HTTP_STATUS.OK).json({
      message: 'User login successfully!',
      user: userDocument,
      token: userJwt
    });
  }
}
