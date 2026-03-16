import { forwardRef, Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import {
  Message,
  MessageSchema
} from './message.schema'

import {
  Conversation,
  ConversationSchema
} from './conversation.schema'

import { MessagesService } from './messages.service'
import { MessagesController } from './messages.controller'
import { RealtimeModule } from '../realtime/realtime.module'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Message.name, schema: MessageSchema },
      { name: Conversation.name, schema: ConversationSchema },
    ]),
    forwardRef(() => RealtimeModule),
  ],
  providers: [MessagesService],
  controllers: [MessagesController],
  exports: [MessagesService], 
})
export class MessagesModule {}