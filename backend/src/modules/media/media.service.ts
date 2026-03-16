import { Injectable } from '@nestjs/common'

import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
} from '@aws-sdk/client-s3'

import sharp from 'sharp'

@Injectable()
export class MediaService {

  private s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY!,
      secretAccessKey: process.env.AWS_SECRET_KEY!,
    },
  })

  async processImage(
    bucket: string,
    key: string,
  ) {

    const object = await this.s3.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: key,
      })
    )

    const buffer = await object.Body!.transformToByteArray()

    const optimized = await sharp(buffer)
      .resize(1080)
      .jpeg({ quality: 80 })
      .toBuffer()

    const optimizedKey =
      key.replace('posts/', 'posts/optimized/')

    await this.s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: optimizedKey,
        Body: optimized,
        ContentType: 'image/jpeg',
      })
    )

    return optimizedKey
  }
}