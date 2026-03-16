import { Module } from '@nestjs/common'

import { MediaService } from './media.service'
import { MediaProcessor } from './media.processor'

@Module({
  providers: [
    MediaService,
    MediaProcessor,
  ],
  exports: [MediaService],
})
export class MediaModule {}