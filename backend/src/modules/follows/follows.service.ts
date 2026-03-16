import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Follow, FollowDocument } from './follows.schema';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/notifications.schema';

@Injectable()
export class FollowsService {
  constructor(
    @InjectModel(Follow.name)
    private readonly followModel: Model<FollowDocument>,

    private readonly notificationsService: NotificationsService,
  ) {}

  async followUser(
    followerId: string,
    followingId: string,
  ): Promise<FollowDocument> {
    const followerObjectId = new Types.ObjectId(followerId);
    const followingObjectId = new Types.ObjectId(followingId);

    if (followerId === followingId) {
      throw new ConflictException('Cannot follow yourself');
    }

    const existing = await this.followModel.findOne({
      followerId: followerObjectId,
      followingId: followingObjectId,
    });

    if (existing) {
      throw new ConflictException('Already following user');
    }

    const follow = new this.followModel({
      followerId: followerObjectId,
      followingId: followingObjectId,
    });

    await this.notificationsService.createNotification(
      followingId,
      followerId,
      NotificationType.FOLLOW,
    );

    return follow.save();
  }

  async unfollowUser(followerId: string, followingId: string): Promise<void> {
    const followerObjectId = new Types.ObjectId(followerId);
    const followingObjectId = new Types.ObjectId(followingId);

    const result = await this.followModel.findOneAndDelete({
      followerId: followerObjectId,
      followingId: followingObjectId,
    });

    if (!result) {
      throw new NotFoundException('Follow relationship not found');
    }
  }

  async getFollowingIds(userId: string): Promise<Types.ObjectId[]> {
    const userObjectId = new Types.ObjectId(userId);

    const follows = await this.followModel
      .find({ followerId: userObjectId })
      .select('followingId')
      .lean();

    return follows.map((f) => f.followingId);
  }
}
