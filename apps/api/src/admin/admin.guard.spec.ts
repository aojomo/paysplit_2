import { ForbiddenException } from '@nestjs/common';
import { UserRole } from '../../generated/prisma/enums.js';
import type { AuthenticatedRequest } from '../auth/auth.guard.js';
import { AdminGuard } from './admin.guard.js';

function createContext(role: UserRole) {
  const request = { user: { role } } as AuthenticatedRequest;
  return {
    switchToHttp: () => ({ getRequest: () => request }),
  } as never;
}

describe('AdminGuard', () => {
  it('allows users whose persisted role is ADMIN', () => {
    expect(new AdminGuard().canActivate(createContext(UserRole.ADMIN))).toBe(true);
  });

  it('rejects ordinary customers', () => {
    expect(() => new AdminGuard().canActivate(createContext(UserRole.CUSTOMER))).toThrow(
      ForbiddenException,
    );
  });
});
