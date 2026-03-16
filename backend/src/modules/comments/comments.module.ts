import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { Comment, CommentSchema } from './comments.schema'
import { CommentsService } from './comments.service'
import { CommentsController } from './comments.controller'

import { NotificationsModule } from '../notifications/notifications.module'
import { PostsModule } from '../posts/posts.module'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Comment.name, schema: CommentSchema },
    ]),
    NotificationsModule,
    PostsModule,
  ],
  providers: [CommentsService],
  controllers: [CommentsController],
})
export class CommentsModule {}