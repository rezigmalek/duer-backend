import { Module } from '@nestjs/common';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth/auth.js';
import { ProfileModule } from './profiles/profile.module.js';

@Module({
  imports: [
    AuthModule.forRoot({ auth }),
    ProfileModule,
  ],
})
export class AppModule {}