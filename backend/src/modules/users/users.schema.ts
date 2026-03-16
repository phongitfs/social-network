import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {

  _id: Types.ObjectId;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop()
  display_name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop()
  avatar: string;

  @Prop()
  bio: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.index(
  {
    username: 'text',
    display_name: 'text',
  },
  {
    weights: {
      username: 5,
      display_name: 1,
    },
  },
);