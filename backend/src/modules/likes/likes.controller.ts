import {
  Controller,
  Post,
  Delete,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { LikesService } from './likes.service'
import { CurrentUser } from 'src/common/decorators/current-user.decorator'
import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller('posts')
export class LikesController {

  constructor(
    private readonly likesService: LikesService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post(':id/like')
  like(
    @Param('id') postId: string,
    @CurrentUser() user: JwtUser,
  ) {

    return this.likesService.likePost(user.id, postId)
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id/like')
  unlike(
    @Param('id') postId: string,
    @CurrentUser() user: JwtUser,
  ) {

    return this.likesService.unlikePost(user.id, postId)
  }
}