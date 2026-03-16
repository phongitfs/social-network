import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { Post, PostSchema } from '../posts/posts.schema'
import { Follow, FollowSchema } from '../follows/follows.schema'

import { FeedService } from './feed.service'
import { FeedController } from './feed.controller'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Post.name, schema: PostSchema },
      { name: Follow.name, schema: FollowSchema },
    ]),
  ],
  providers: [FeedService],
  controllers: [FeedController],
})
export class FeedModule {}