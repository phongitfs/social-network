import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type FollowDocument = HydratedDocument<Follow>

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Follow {

  _id: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  followerId: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  followingId: Types.ObjectId
}

export const FollowSchema = SchemaFactory.createForClass(Follow)

FollowSchema.index({ followerId: 1, followingId: 1 }, { unique: true })