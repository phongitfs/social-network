import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type CommentDocument = HydratedDocument<Comment>

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Comment {

  _id: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  postId: Types.ObjectId

  @Prop({ type: Types.ObjectId, required: true, index: true })
  userId: Types.ObjectId

  @Prop({ required: true })
  content: string
}

export const CommentSchema = SchemaFactory.createForClass(Comment)

CommentSchema.index({ postId: 1, createdAt: -1 })