import {
  Controller,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { FollowsService } from './follows.service'
import { CurrentUser } from 'src/common/decorators/current-user.decorator'
import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller('users')
export class FollowsController {

  constructor(
    private readonly followsService: FollowsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post(':id/follow')
  follow(
    @Param('id') followingId: string,
    @CurrentUser() user: JwtUser,
  ) {
    const followerId = user.id

    return this.followsService.followUser(
      followerId,
      followingId,
    )
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id/follow')
  unfollow(
    @Param('id') followingId: string,
    @CurrentUser() user: JwtUser,
  ) {
    const followerId = user.id

    return this.followsService.unfollowUser(
      followerId,
      followingId,
    )
  }
}