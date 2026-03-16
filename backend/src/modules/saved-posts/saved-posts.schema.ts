import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { HydratedDocument, Types } from 'mongoose'

export type SavedPostDocument = HydratedDocument<SavedPost>

@Schema({
  timestamps: true,
})
export class SavedPost {

  _id: Types.ObjectId

  @Prop({
    type: Types.ObjectId,
    required: true,
    index: true,
  })
  userId: Types.ObjectId

  @Prop({
    type: Types.ObjectId,
    required: true,
    index: true,
  })
  postId: Types.ObjectId

  createdAt: Date
  updatedAt: Date
}

export const SavedPostSchema =
  SchemaFactory.createForClass(SavedPost)

SavedPostSchema.index(
  { userId: 1, postId: 1 },
  { unique: true },
)