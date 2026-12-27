import { Controller, Get } from '@nestjs/common';
import { Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';

@Controller('profile')
export class ProfileController {
  @Get()
  getProfile(@Session() session: UserSession) {
    return {
      user: session.user,
    };
  }
}