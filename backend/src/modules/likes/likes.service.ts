import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common'

import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'

import { Like, LikeDocument } from './likes.schema'

import { PostsService } from '../posts/posts.service'

import {
  NotificationsService,
} from '../notifications/notifications.service'

import {
  NotificationType,
} from '../notifications/notifications.schema'

@Injectable()
export class LikesService {

  constructor(
    @InjectModel(Like.name)
    private readonly likeModel: Model<LikeDocument>,

    private readonly postsService: PostsService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async likePost(
    userId: string,
    postId: string,
  ): Promise<LikeDocument> {

    const userObjectId = new Types.ObjectId(userId)
    const postObjectId = new Types.ObjectId(postId)

    const existing = await this.likeModel.findOne({
      userId: userObjectId,
      postId: postObjectId,
    })

    if (existing) {
      throw new ConflictException('Post already liked')
    }

    const like = new this.likeModel({
      userId: userObjectId,
      postId: postObjectId,
    })

    const savedLike = await like.save()

    const post = await this.postsService.findById(postId)

    if (!post) {
      throw new NotFoundException('Post not found')
    }

    const postAuthorId = post.authorId.toString()

    if (postAuthorId !== userId) {

      await this.notificationsService.createNotification(
        postAuthorId,
        userId,
        NotificationType.LIKE,
        postId,
      )

    }

    return savedLike
  }

  async unlikePost(
    userId: string,
    postId: string,
  ): Promise<void> {

    const userObjectId = new Types.ObjectId(userId)
    const postObjectId = new Types.ObjectId(postId)

    const result = await this.likeModel.findOneAndDelete({
      userId: userObjectId,
      postId: postObjectId,
    })

    if (!result) {
      throw new NotFoundException('Like not found')
    }
  }

  async countLikes(postId: string): Promise<number> {

    const postObjectId = new Types.ObjectId(postId)

    return this.likeModel.countDocuments({
      postId: postObjectId,
    })
  }
}