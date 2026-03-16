import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { Follow, FollowSchema } from './follows.schema'
import { FollowsService } from './follows.service'
import { FollowsController } from './follows.controller'
import { NotificationsModule } from '../notifications/notifications.module'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Follow.name, schema: FollowSchema },
    ]),
    NotificationsModule,
  ],
  providers: [FollowsService],
  controllers: [FollowsController],
  exports: [FollowsService],
})
export class FollowsModule {}