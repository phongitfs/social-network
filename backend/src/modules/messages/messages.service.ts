import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Message, MessageDocument } from './message.schema';

import { Conversation, ConversationDocument } from './conversation.schema';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import { MessagePayload } from '../realtime/realtime.types';

@Injectable()
export class MessagesService {
  constructor(
    @InjectModel(Message.name)
    private readonly messageModel: Model<MessageDocument>,

    @InjectModel(Conversation.name)
    private readonly conversationModel: Model<ConversationDocument>,

    @Inject(forwardRef(() => RealtimeGateway))
    private readonly realtimeGateway: RealtimeGateway,
  ) {}

  async sendMessage(senderId: string, receiverId: string, content: string) {
    const sender = new Types.ObjectId(senderId);
    const receiver = new Types.ObjectId(receiverId);

    let conversation = await this.conversationModel.findOne({
      participants: { $all: [sender, receiver] },
    });

    if (!conversation) {
      conversation = await this.conversationModel.create({
        participants: [sender, receiver],
        lastMessage: content,
      });
    } else {
      conversation.lastMessage = content;
      await conversation.save();
    }

    const message = await this.messageModel.create({
      conversationId: conversation._id,
      senderId: sender,
      content,
    });

    const payload = this.buildPayload(message);

    this.realtimeGateway.emitMessage(receiverId,payload);

    return message;
  }

  async getConversations(userId: string) {
    const user = new Types.ObjectId(userId);

    return this.conversationModel
      .find({
        participants: user,
      })
      .sort({ updatedAt: -1 })
      .lean();
  }

  async getMessages(conversationId: string) {
    const id = new Types.ObjectId(conversationId);

    return this.messageModel
      .find({
        conversationId: id,
      })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
  }

  private buildPayload(message: MessageDocument): MessagePayload {
    return {
      id: message.id.toString(),
      conversationId: message.conversationId.toString(),
      senderId: message.senderId.toString(),
      content: message.content,
      createdAt: message.createdAt.toISOString(),
    };
  }
}
