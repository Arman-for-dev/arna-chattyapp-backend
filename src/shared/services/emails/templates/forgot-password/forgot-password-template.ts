import fs from 'fs';
import ejs from 'ejs';



class ForgotPasswordTemplate {
  public passwordForgetTemplate(username: string, resetLink: string): string {
    return ejs.render(fs.readFileSync(__dirname + '/forgot-password-template.ejs', 'utf-8'),{
      username,
      resetLink,
      image_url: 'https://e7.pngegg.com/pngimages/615/445/png-clipart-lock-icon-lock-thumbnail.png'
    })
  }
}


export const forgotPasswordTemplate: ForgotPasswordTemplate = new ForgotPasswordTemplate();
