import { Controller, Get, Param, Post, Body, UseGuards, Query } from '@nestjs/common';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtUser } from '../auth/interfaces/jwt-user.interface';
import { CursorPaginationDto } from 'src/common/dto/pagination.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() dto: CreatePostDto, @CurrentUser() user: JwtUser) {
    return this.postsService.create(user.id, dto.images, dto.caption);
  }

  @Get(':id')
  async getPost(@Param('id') id: string) {
    return this.postsService.findById(id);
  }

  @Get('user/:userId')
  async getUserPosts(@Param('userId') userId: string) {
    return this.postsService.findUserPosts(userId);
  }

  @Get()
  getPosts(@Query() query: CursorPaginationDto) {
    return this.postsService.getPosts(query);
  }
}
