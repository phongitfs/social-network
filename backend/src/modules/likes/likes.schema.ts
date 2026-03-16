import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type LikeDocument = HydratedDocument<Like>

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Like {

  _id: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  postId: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  userId: Types.ObjectId
}

export const LikeSchema = SchemaFactory.createForClass(Like)

LikeSchema.index({ postId: 1, userId: 1 }, { unique: true })