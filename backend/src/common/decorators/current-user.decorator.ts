import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { JwtUser } from 'src/modules/auth/interfaces/jwt-user.interface';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): JwtUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);