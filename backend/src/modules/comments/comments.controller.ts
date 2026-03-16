import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { CommentsService } from './comments.service'
import { CreateCommentDto } from './dto/create-comment.dto'
import { CurrentUser } from 'src/common/decorators/current-user.decorator'
import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller()
export class CommentsController {

  constructor(
    private readonly commentsService: CommentsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('posts/:id/comments')
  createComment(
    @Param('id') postId: string,
    @Body() dto: CreateCommentDto,
    @CurrentUser() user: JwtUser,
  ) {

    return this.commentsService.createComment(
      user.id,
      postId,
      dto.content,
    )
  }

  @Get('posts/:id/comments')
  getPostComments(
    @Param('id') postId: string,
    @Query('limit') limit = '20',
    @Query('offset') offset = '0',
  ) {

    return this.commentsService.getPostComments(
      postId,
      Number(limit),
      Number(offset),
    )
  }

  @UseGuards(JwtAuthGuard)
  @Delete('comments/:id')
  deleteComment(
    @Param('id') commentId: string,
    @CurrentUser() user: JwtUser,
  ) {

    return this.commentsService.deleteComment(
      user.id,
      commentId,
    )
  }
}