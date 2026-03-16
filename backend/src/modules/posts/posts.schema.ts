import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PostDocument = HydratedDocument<Post>;

@Schema({ timestamps: true })
export class Post {
  @Prop({ type: Types.ObjectId, required: true })
  authorId: Types.ObjectId;

  @Prop()
  caption: string;

  @Prop([String])
  images: string[];
}

export const PostSchema = SchemaFactory.createForClass(Post);