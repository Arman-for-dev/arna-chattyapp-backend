import {Request, Response} from 'express';
import HTTP_STATUS from 'http-status-codes';
import { emailSchema, passwordSchema } from "@auth/schemes/password";
import { JoiValidationError } from "@global/decorators/joi-validation.decorator";
import { ANIAuthDocument } from '@auth/interfaces/auth.interface';
import { authService } from '@service/db/auth.service';
import { BadRequestError } from '@global/helpers/error-handler';
import crypto from 'crypto';
import { config } from '@root/config';
import { forgotPasswordTemplate } from '@service/emails/templates/forgot-password/forgot-password-template';
import { emailQueue } from '@service/queues/email.queue';
import { ANIResetPasswordParams } from '@user/interfaces/user.interface';
import publicIP from 'ip';
import moment from 'moment';
import { resetPasswordTemplate } from '@service/emails/templates/reset-password/reset-password-template';


export class Password {
  @JoiValidationError(emailSchema)
  public async create(req: Request, res: Response): Promise<void> {
    const { email } = req.body;
    const existUser: ANIAuthDocument = await authService.getUserByEmail(email);

    if(!existUser){
      throw new BadRequestError('Invalid credentials')
    }

    const randomBytes: Buffer = await Promise.resolve(crypto.randomBytes(20));
    const randomCharacters: string = randomBytes.toString('hex');

    await authService.updatePasswordToken(`${existUser._id}`, randomCharacters, Date.now() * 60 * 60 * 1000);

    const resetLink = `${config.CLIENT_URL}/reset-password?token=${randomCharacters}`;

    const template: string = forgotPasswordTemplate.passwordForgetTemplate(existUser.username!, resetLink);

    emailQueue.addEmailJob('forgotPasswordEmail', {template, receiverEmail: email, subject: 'Reset your password!'})

    res.status(HTTP_STATUS.OK).json({message: "Password reset email sent!"})
  }

  @JoiValidationError(passwordSchema)
  public async update(req: Request, res: Response): Promise<void> {
    const { password, confirmPassword } = req.body;

    const { token } = req.params;

    if( password !== confirmPassword){
      throw new BadRequestError('Invalid credentials')
    }
    const existUser: ANIAuthDocument = await authService.getAuthUserByPasswordToken(token);
    if(!existUser){
      throw new BadRequestError('Reset password token expire')
    }

    existUser.password = password;
    existUser.passwordResetExpires = undefined;
    existUser.passwordResetToken = undefined;
    await existUser.save();


    const templateParams: ANIResetPasswordParams = {
      username: existUser.username!,
      email: existUser.email!,
      ipaddress: publicIP.address(),
      date: moment().format('DD/MM/YYYY HH:mm')
    }


    const template: string = resetPasswordTemplate.passwordResetTemplate(templateParams);

    emailQueue.addEmailJob('forgotPasswordEmail', {template, receiverEmail: existUser.email!, subject: 'Password reset confirmation!'})

    res.status(HTTP_STATUS.OK).json({message: "Password update successfully!"})
  }



}
