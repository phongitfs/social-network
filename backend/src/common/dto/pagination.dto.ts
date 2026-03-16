import { IsOptional, IsString, IsNumberString } from 'class-validator'

export class CursorPaginationDto {

  @IsOptional()
  @IsString()
  cursor?: string

  @IsOptional()
  @IsNumberString()
  limit?: string
}