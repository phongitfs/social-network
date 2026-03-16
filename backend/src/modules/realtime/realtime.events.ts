export const SOCKET_EVENTS = {
  REGISTER: 'register',

  NOTIFICATION_NEW: 'notification:new',

  MESSAGE_SEND: 'message:send',
  MESSAGE_NEW: 'message:new',
} as const

export type SocketEvent =
  typeof SOCKET_EVENTS[keyof typeof SOCKET_EVENTS]