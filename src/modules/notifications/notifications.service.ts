import { Injectable } from '@nestjs/common';
import { MailerService } from '../../infrastructure/mailer/mailer.service';
import { welcomeTemplate, orderConfirmationTemplate, otpTemplate } from '../../infrastructure/mailer/mailer.templates';

@Injectable()
export class NotificationsService {
  constructor(private mailerService: MailerService) {}

  async sendWelcome(email: string, name: string) {
    const mail = welcomeTemplate(name);
    await this.mailerService.sendMail({ ...mail, to: email });
  }

  async sendOtp(email: string, otp: string) {
    const mail = otpTemplate(otp);
    await this.mailerService.sendMail({ ...mail, to: email });
  }

  async sendOrderConfirmation(email: string, orderId: string, total: string) {
    const mail = orderConfirmationTemplate(orderId, total);
    await this.mailerService.sendMail({ ...mail, to: email });
  }
}
