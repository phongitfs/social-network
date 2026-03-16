import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Post, PostDocument } from '../posts/posts.schema';
import { Follow, FollowDocument } from '../follows/follows.schema';

@Injectable()
export class FeedService {
  constructor(
    @InjectModel(Post.name)
    private readonly postModel: Model<PostDocument>,

    @InjectModel(Follow.name)
    private readonly followModel: Model<FollowDocument>,
  ) {}

  async getFeed(userId: string, cursor?: string) {
    const userObjectId = new Types.ObjectId(userId);

    const followingIds = await this.followModel.distinct('followingId', {
      followerId: userObjectId,
    });

    const authorIds = [userObjectId, ...followingIds];

    console.log('Author IDs for feed:', authorIds);

    const query: any = {
      authorId: { $in: authorIds },
    };
    console.log('Feed query:', query);

    if (cursor) {
      query.createdAt = { $lt: new Date(cursor) };
    }

    const posts = await this.postModel
      .find(query)
      .select('authorId content images createdAt likesCount commentsCount')
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    return posts;
  }
}
