import { forwardRef, Module } from '@nestjs/common'
import { RealtimeGateway } from './realtime.gateway'
import { MessagesModule } from '../messages/messages.module'

@Module({
   imports: [
    forwardRef(() => MessagesModule),
  ],
  providers: [RealtimeGateway],
  exports: [RealtimeGateway],
})
export class RealtimeModule {}