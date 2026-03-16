import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './users.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(data: Partial<User>): Promise<UserDocument> {
    const user = new this.userModel(data);
    return user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email });
  }

  async findByUsername(username: string) {
    const user = await this.userModel.findOne({ username });

    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  async findById(id: string) {
    return this.userModel.findById(id);
  }

  async searchUsers(query: string) {
    return this.userModel
      .find({
        username: {
          $regex: `^${query}`,
          $options: 'i',
        },
      })
      .select('_id username display_name avatar')
      .limit(20);
  }
}
