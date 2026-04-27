import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { Provider } from '@nestjs/common';

export const CloudinaryProvider: Provider = {
  provide: 'CLOUDINARY',
  useFactory: (configService: ConfigService) => {
    const env = process.env.NODE_ENV || 'development';
    cloudinary.config({
      cloud_name: configService.get<string>(`${env}.cloudinary.name`),
      api_key: configService.get<string>(`${env}.cloudinary.apiKey`),
      api_secret: configService.get<string>(`${env}.cloudinary.apiSecret`),
    });
    return cloudinary;
  },
  inject: [ConfigService],
};
