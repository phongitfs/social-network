import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { Like, LikeSchema } from './likes.schema'
import { LikesService } from './likes.service'
import { LikesController } from './likes.controller'
import { PostsModule } from '../posts/posts.module'
import { NotificationsModule } from '../notifications/notifications.module'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Like.name, schema: LikeSchema },
    ]),
    PostsModule,
    NotificationsModule,
  ],
  providers: [LikesService],
  controllers: [LikesController],
  exports: [LikesService],
})
export class LikesModule {}