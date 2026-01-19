import { Request, Response } from 'express';
import { config } from '@root/config';
import Jwt from 'jsonwebtoken';
import { JoiValidationError } from '@global/decorators/joi-validation.decorator';
import { loginSchema } from '@auth/schemes/signin';
import { ANIAuthDocument } from '@auth/interfaces/auth.interface';
import { authService } from '@service/db/auth.service';
import { BadRequestError } from '@global/helpers/error-handler';
import HTTP_STATUS from 'http-status-codes';
import { ANIResetPasswordParams, ANIUserDocument } from '@user/interfaces/user.interface';
import { userService } from '@service/db/user.service';
import { mailTransport } from '@service/emails/mail.transport';
import { forgotPasswordTemplate } from '@service/emails/templates/forgot-password/forgot-password-template';
import { emailQueue } from '@service/queues/email.queue';
import publicIP from 'ip';
import moment from 'moment';
import { resetPasswordTemplate } from '@service/emails/templates/reset-password/reset-password-template';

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


    // const userDocument: ANIUserDocument = {
    //   ...user,
    //   authId: userExist!._id,
    //   username: userExist!.username,
    //   email: userExist!.email,
    //   avatarColor: userExist!.avatarColor,
    //   uId: userExist!.uId,
    //   createdAt: userExist!.createdAt
    // } as ANIUserDocument;

    // await mailTransport.sendEmail('caleb.bins41@ethereal.email', 'Testing development email','This is a test email.');

    // const resetLink = `${config.CLIENT_URL}/reset-password?token=123456789055444`;
    // const template: string = forgotPasswordTemplate.passwordForgetTemplate(userExist.username!, resetLink);
    // emailQueue.addEmailJob('forgotPasswordEmail', {template, receiverEmail: 'moses.murazik@ethereal.email', subject: 'Reset your password' })


    const templateParams: ANIResetPasswordParams = {
      username: userExist.username!,
      email: userExist.email!,
      ipaddress: publicIP.address(),
      date: moment().format('DD/MM/YYYY HH:mm')
    };

    const template: string = resetPasswordTemplate.passwordResetTemplate(templateParams);

    emailQueue.addEmailJob('forgotPasswordEmail', {template, receiverEmail: 'moses.murazik@ethereal.email', subject: 'Reset your password' })

    req.session = { jwt: userJwt };
    res.status(HTTP_STATUS.OK).json({
      message: 'User login successfully!',
      user: userExist,
      token: userJwt
    });
  }
}
