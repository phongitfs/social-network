import { IsOptional, IsString, IsArray } from 'class-validator'

export class CreatePostDto {

  @IsOptional()
  @IsString()
  caption?: string

  @IsArray()
  images: string[]

}