import { config } from "@root/config";
import Logger from "bunyan";
import nodemailer from 'nodemailer';
import Mail from 'nodemailer/lib/mailer';
import sendGridMail from '@sendgrid/mail';
import { BadRequestError } from "@global/helpers/error-handler";

interface ANIMailOption {
  from: string;
  to: string;
  subject: string;
  html: string
}

const log: Logger = config.createLogger('mailOptions');
sendGridMail.setApiKey(config.SENDGRID_API_KEY!);


class MailTransport {


  public async sendEmail(receiverEmail: string, subject: string,  body: string): Promise<void>{
    if(config.NODE_ENV === 'test' || config.NODE_ENV === 'development'){
      this.developmentEmailSender(receiverEmail, subject, body);
    }else {
      this.productionEmailSender(receiverEmail, subject, body);
    }
  }

  private async developmentEmailSender(receiverEmail: string, subject: string,  body: string): Promise<void> {
    const transporter: Mail = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
          user: config.SENDER_EMAIL,
          pass: config.SENDER_EMAIL_PASSWORD
      }
    });

    const mailOptions: ANIMailOption = {
      from: `Chatty App <${config.SENDER_EMAIL}>`,
      to: receiverEmail,
      subject,
      html: body
    }

    const info = await transporter.sendMail({
      from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
      to: "bar@example.com, baz@example.com",
      subject: "Hello ✔",
      text: "Hello world?", // plain‑text body
      html: "<b>Hello world?</b>", // HTML body
    });

    try {
      await transporter.sendMail(mailOptions);
    } catch (error) {
      log.error('Error sending email', error);
      throw new BadRequestError('Error sending email');
    }
  }

  private async productionEmailSender(receiverEmail: string, subject: string,  body: string): Promise<void> {

    const mailOptions: ANIMailOption = {
      from: `Chatty App <${config.SENDER_EMAIL}>`,
      to: receiverEmail,
      subject,
      html: body
    }

    try {
      await sendGridMail.send(mailOptions);
      log.info('Email send successfully')
    } catch (error) {
      log.error('Error sending email', error);
      throw new BadRequestError('Error sending email');
    }
  }
}


export const mailTransport: MailTransport = new MailTransport();
