import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

import { SavedPostsService } from './saved-posts.service'

import { CurrentUser } from '../../common/decorators/current-user.decorator'
import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller()
export class SavedPostsController {

  constructor(
    private readonly savedPostsService: SavedPostsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('posts/:id/save')
  savePost(
    @Param('id') postId: string,
    @CurrentUser() user: JwtUser,
  ) {

    return this.savedPostsService.savePost(
      user.id,
      postId,
    )
  }

  @UseGuards(JwtAuthGuard)
  @Delete('posts/:id/save')
  unsavePost(
    @Param('id') postId: string,
    @CurrentUser() user: JwtUser,
  ) {

    return this.savedPostsService.unsavePost(
      user.id,
      postId,
    )
  }

  @UseGuards(JwtAuthGuard)
  @Get('saved-posts')
  getSavedPosts(
    @CurrentUser() user: JwtUser,
  ) {

    return this.savedPostsService.getSavedPosts(
      user.id,
    )
  }
}