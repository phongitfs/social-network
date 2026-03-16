import { Injectable } from '@nestjs/common'
import { MediaService } from './media.service'

@Injectable()
export class MediaProcessor {

  constructor(
    private readonly mediaService: MediaService,
  ) {}

  async handleImageUpload(
    bucket: string,
    key: string,
  ) {

    if (!key.startsWith('posts/')) return

    await this.mediaService.processImage(
      bucket,
      key,
    )
  }
}