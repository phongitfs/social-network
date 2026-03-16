import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Comment, CommentDocument } from './comments.schema';

import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/notifications.schema';
import { PostsService } from '../posts/posts.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name)
    private readonly commentModel: Model<CommentDocument>,

    private readonly notificationsService: NotificationsService,
    private readonly postsService: PostsService,
  ) {}

  async createComment(
    userId: string,
    postId: string,
    content: string,
  ): Promise<CommentDocument> {
    const userObjectId = new Types.ObjectId(userId);
    const postObjectId = new Types.ObjectId(postId);

    const comment = new this.commentModel({
      userId: userObjectId,
      postId: postObjectId,
      content,
    });

    const post = await this.postsService.findById(postId);

    if (post && post.authorId.toString() !== userId) {
      await this.notificationsService.createNotification(
        post.authorId.toString(),
        userId,
        NotificationType.COMMENT,
        postId,
      );
    }

    return comment.save();
  }

  async deleteComment(userId: string, commentId: string): Promise<void> {
    const userObjectId = new Types.ObjectId(userId);
    const commentObjectId = new Types.ObjectId(commentId);

    const comment = await this.commentModel.findById(commentObjectId);

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (!comment.userId.equals(userObjectId)) {
      throw new ForbiddenException('Cannot delete this comment');
    }

    await comment.deleteOne();
  }

  async getPostComments(postId: string, limit = 20, offset = 0) {
    const postObjectId = new Types.ObjectId(postId);

    return this.commentModel
      .find({ postId: postObjectId })
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit)
      .lean();
  }
}
