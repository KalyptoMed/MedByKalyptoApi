import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { MailOptions } from './mailer.templates';

@Injectable()
export class MailerService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    const env = process.env.NODE_ENV === 'production' ? 'production' : 'development';
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>(`${env}.mail.MAIL_HOST`),
      port: this.configService.get<number>(`${env}.mail.MAIL_PORT`),
      secure: false,
      auth: {
        user: this.configService.get<string>(`${env}.mail.MAIL_USER`),
        pass: this.configService.get<string>(`${env}.mail.MAIL_PASS`),
      },
      tls: { rejectUnauthorized: false },
    });
  }

  async sendMail(options: MailOptions): Promise<void> {
    await this.transporter.sendMail({
      from: '"MedByKalypto" <no-reply@medbykalypto.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
    });
  }
}
