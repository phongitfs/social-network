import { Controller, Get, UseGuards } from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { FeedService } from './feed.service'
import { CurrentUser } from 'src/common/decorators/current-user.decorator'

import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller('feed')
export class FeedController {

  constructor(
    private readonly feedService: FeedService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getFeed(
    @CurrentUser() user: JwtUser
  ) {

    return this.feedService.getFeed(user.id)
  }
}