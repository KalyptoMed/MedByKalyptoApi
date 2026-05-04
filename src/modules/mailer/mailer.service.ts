import { Injectable } from '@nestjs/common';
import * as Mail from 'nodemailer/lib/mailer';

@Injectable()
export class MailerService {
  private nodemailerTransport: Mail;
}
