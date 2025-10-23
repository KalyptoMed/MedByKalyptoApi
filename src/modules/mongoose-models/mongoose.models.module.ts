import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { DatabaseModelNames } from 'src/shared/enums';
import { UserSchema } from '../users/schemas/user.schema';


// Purpose: Centralized module to manage all Mongoose models and schemas to avoid circular dependencies

@Module({
  imports: [
    MongooseModule.forFeature([
      // All database models and schemas go here

      { name: DatabaseModelNames.USER, schema: UserSchema },

    ]),
  ],
  exports: [MongooseModule],
})
export class MongooseModelsModule {}
