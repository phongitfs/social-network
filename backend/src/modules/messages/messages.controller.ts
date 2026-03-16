import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards
} from '@nestjs/common'

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { MessagesService } from './messages.service'
import { CurrentUser } from 'src/common/decorators/current-user.decorator'

import type { JwtUser } from '../auth/interfaces/jwt-user.interface'

@Controller()
export class MessagesController {

  constructor(
    private readonly messagesService: MessagesService
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('messages')
  sendMessage(
    @CurrentUser() user: JwtUser,
    @Body() body: { receiverId: string; content: string }
  ) {

    return this.messagesService.sendMessage(
      user.id,
      body.receiverId,
      body.content
    )
  }

  @UseGuards(JwtAuthGuard)
  @Get('conversations')
  getConversations(
    @CurrentUser() user: JwtUser
  ) {

    return this.messagesService.getConversations(user.id)
  }

  @UseGuards(JwtAuthGuard)
  @Get('messages/:conversationId')
  getMessages(
    @Param('conversationId') id: string
  ) {

    return this.messagesService.getMessages(id)
  }
}