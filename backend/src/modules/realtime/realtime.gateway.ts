import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  ConnectedSocket,
  MessageBody,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

import {
  ServerToClientEvents,
  ClientToServerEvents,
  NotificationPayload,
  MessagePayload,
} from './realtime.types';

import { SOCKET_EVENTS } from './realtime.events';
import { MessagesService } from '../messages/messages.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class RealtimeGateway implements OnGatewayDisconnect {
  constructor(private readonly messagesService: MessagesService) {}

  @WebSocketServer()
  server: Server<ClientToServerEvents, ServerToClientEvents>;

  private userSockets = new Map<string, Set<string>>();
  private socketUsers = new Map<string, string>();

  @SubscribeMessage(SOCKET_EVENTS.REGISTER)
  registerUser(
    @MessageBody() userId: string,
    @ConnectedSocket() socket: Socket,
  ) {
    let sockets = this.userSockets.get(userId);

    if (!sockets) {
      sockets = new Set();
      this.userSockets.set(userId, sockets);
    }

    sockets.add(socket.id);
    this.socketUsers.set(socket.id, userId);
  }

  @SubscribeMessage(SOCKET_EVENTS.MESSAGE_SEND)
  async handleSendMessage(
    @MessageBody() payload: { receiverId: string; content: string },
    @ConnectedSocket() socket: Socket,
  ) {
    const senderId = this.socketUsers.get(socket.id);
    console.log(`Received message from user ${senderId} to ${payload.receiverId}:`, payload.content);

    if (!senderId) return;

    console.log("chay vao day roi");
    await this.messagesService.sendMessage(
      senderId,
      payload.receiverId,
      payload.content,
    );
    return;
  }

  handleDisconnect(socket: Socket) {
    const userId = this.socketUsers.get(socket.id);

    if (!userId) return;

    const sockets = this.userSockets.get(userId);

    if (!sockets) return;

    sockets.delete(socket.id);
    this.socketUsers.delete(socket.id);

    if (sockets.size === 0) {
      this.userSockets.delete(userId);
    }
  }

  emitNotification(userId: string, payload: NotificationPayload) {
    this.emitToUser(userId, SOCKET_EVENTS.NOTIFICATION_NEW, payload);
  }

  emitMessage(userId: string, payload: MessagePayload): void {
    this.emitToUser(userId, SOCKET_EVENTS.MESSAGE_NEW, payload);
  }

  private emitToUser(
    userId: string,
    event: keyof ServerToClientEvents,
    payload: any,
  ) {
    const sockets = this.userSockets.get(userId);
    console.log(`Emitting event '${event}' to user ${userId} on sockets:`, sockets);

    if (!sockets) return;

    for (const socketId of sockets) {
      this.server.to(socketId).emit(event, payload);
    }
  }
}
