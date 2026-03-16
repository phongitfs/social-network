import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Post, PostDocument } from './posts.schema';
import { CursorPaginationDto } from 'src/common/dto/pagination.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private readonly postModel: Model<PostDocument>,
  ) {}

  async create(authorId: string, images: string[], caption?: string) {
    return this.postModel.create({
      authorId: new Types.ObjectId(authorId),
      caption,
      images,
    });
  }

  async findById(postId: string) {
    const postObjectId = new Types.ObjectId(postId);

    return this.postModel.findById(postObjectId);
  }
  
  async delete(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);

    if (!post) return;

    if (post.authorId.toString() !== userId) {
      throw new ForbiddenException();
    }

    await post.deleteOne();
  }

  async findUserPosts(userId: string) {
    return this.postModel.find({ authorId: userId }).sort({ createdAt: -1 });
  }

  async getPosts(pagination: CursorPaginationDto) {
    const limit = Math.min(Number(pagination.limit) || 10, 50);

    const filter: any = {};

    if (pagination.cursor) {
      filter._id = {
        $lt: pagination.cursor,
      };
    }

    const posts = await this.postModel
      .find(filter)
      .sort({ _id: -1 })
      .limit(limit);

    const nextCursor = posts.length > 0 ? posts[posts.length - 1]._id : null;

    return {
      data: posts,
      nextCursor,
    };
  }
}
