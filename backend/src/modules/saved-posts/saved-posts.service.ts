import {
  Injectable,
  ConflictException,
} from '@nestjs/common'

import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'

import {
  SavedPost,
  SavedPostDocument,
} from './saved-posts.schema'

@Injectable()
export class SavedPostsService {

  constructor(
    @InjectModel(SavedPost.name)
    private readonly savedPostModel: Model<SavedPostDocument>,
  ) {}

  async savePost(
    userId: string,
    postId: string,
  ) {

    const userObjectId = new Types.ObjectId(userId)
    const postObjectId = new Types.ObjectId(postId)

    const exists = await this.savedPostModel.findOne({
      userId: userObjectId,
      postId: postObjectId,
    })

    if (exists) {
      throw new ConflictException('Post already saved')
    }

    return this.savedPostModel.create({
      userId: userObjectId,
      postId: postObjectId,
    })
  }

  async unsavePost(
    userId: string,
    postId: string,
  ) {

    const userObjectId = new Types.ObjectId(userId)
    const postObjectId = new Types.ObjectId(postId)

    const exists = await this.savedPostModel.findOne({
      userId: userObjectId,
      postId: postObjectId,
    })

    if (!exists) {
      throw new ConflictException('Post not saved')
    }

    return this.savedPostModel.deleteOne({
      userId: userObjectId,
      postId: postObjectId,
    })
  }

  async getSavedPosts(
    userId: string,
  ) {

    const userObjectId = new Types.ObjectId(userId)

    return this.savedPostModel
      .find({
        userId: userObjectId,
      })
      .sort({ createdAt: -1 })
  }
}