import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import {
  SavedPost,
  SavedPostSchema,
} from './saved-posts.schema'

import { SavedPostsService } from './saved-posts.service'
import { SavedPostsController } from './saved-posts.controller'

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: SavedPost.name,
        schema: SavedPostSchema,
      },
    ]),
  ],
  controllers: [SavedPostsController],
  providers: [SavedPostsService],
})
export class SavedPostsModule {}