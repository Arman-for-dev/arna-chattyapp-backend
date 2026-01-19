import fs from 'fs';
import ejs from 'ejs';
import { ANIResetPasswordParams } from '@user/interfaces/user.interface';



class ResetPasswordTemplate {
  public passwordResetTemplate(templateParams: ANIResetPasswordParams): string {
    const {username, email, ipaddress, date} = templateParams;
    return ejs.render(fs.readFileSync(__dirname + '/reset-password-template.ejs', 'utf-8'),{
      username,
      email,
      ipaddress,
      date,
      image_url: 'https://e7.pngegg.com/pngimages/615/445/png-clipart-lock-icon-lock-thumbnail.png'
    })
  }
}

export const resetPasswordTemplate: ResetPasswordTemplate = new ResetPasswordTemplate();
