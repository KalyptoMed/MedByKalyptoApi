import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { AppMailerModule } from '../../infrastructure/mailer/mailer.module';

@Module({
  imports: [AppMailerModule],
  providers: [NotificationsService],
  exports: [NotificationsService],
})
export class NotificationsModule {}
