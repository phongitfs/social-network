import { NotificationType } from '../notifications/notifications.schema'

export interface NotificationPayload {
  id: string
  userId: string
  actorId: string
  type: NotificationType
  postId?: string
  isRead: boolean
  createdAt: string
}

export interface MessagePayload {
  id: string
  conversationId: string
  senderId: string
  content: string
  createdAt: string
}

export interface ServerToClientEvents {
  'notification:new': (payload: NotificationPayload) => void
  'message:new': (payload: MessagePayload) => void
}

export interface ClientToServerEvents {
  register: (userId: string) => void

  'message:send': (payload: {
    receiverId: string
    content: string
  }) => void
}