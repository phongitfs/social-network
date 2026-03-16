import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'

import {
  Notification,
  NotificationDocument,
  NotificationType,
} from './notifications.schema'

import { RealtimeGateway } from '../realtime/realtime.gateway'
import { NotificationPayload } from '../realtime/realtime.types'

@Injectable()
export class NotificationsService {

  constructor(
    @InjectModel(Notification.name)
    private readonly notificationModel: Model<NotificationDocument>,

    private readonly realtimeGateway: RealtimeGateway,
  ) {}

  async createNotification(
    userId: string,
    actorId: string,
    type: NotificationType,
    postId?: string,
  ) {

    const notification = new this.notificationModel({
      userId: new Types.ObjectId(userId),
      actorId: new Types.ObjectId(actorId),
      type,
      postId: postId ? new Types.ObjectId(postId) : undefined,
    })

    const saved = await notification.save()

    const payload = this.buildPayload(saved)

    this.realtimeGateway.emitNotification(userId, payload)

    return payload
  }

  async getUserNotifications(userId: string): Promise<NotificationPayload[]> {

    const userObjectId = new Types.ObjectId(userId)

    const notifications = await this.notificationModel
      .find({ userId: userObjectId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean()

    return notifications.map((n) => this.buildPayload(n))
  }

  async markAsRead(notificationId: string): Promise<NotificationPayload> {

    const id = new Types.ObjectId(notificationId)

    const notification = await this.notificationModel
      .findByIdAndUpdate(
        id,
        { isRead: true },
        { returnDocument: 'after' },
      )
      .lean()

    if (!notification) {
      throw new NotFoundException('Notification not found')
    }

    return this.buildPayload(notification)
  }

  private buildPayload(
    notification: NotificationDocument,
  ): NotificationPayload {

    return {
      id: notification._id.toString(),
      userId: notification.userId.toString(),
      actorId: notification.actorId.toString(),
      type: notification.type,
      postId: notification.postId?.toString(),
      isRead: notification.isRead,
      createdAt: notification.createdAt.toISOString(),
    }
  }
}