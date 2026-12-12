import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from './users.service.js';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const user = {
  id: 'user-1',
  email: 'verified@example.test',
  role: 'USER' as const,
  createdAt: new Date('2026-12-11T00:00:00.000Z'),
};
const profile = { firstName: 'Ayo', lastName: 'Ade', phone: null };
const identity = {
  id: 'auth-user-1',
  email: 'verified@example.test',
  metadata: { first_name: 'Ayo', last_name: 'Ade' },
};

const { userUpsert, profileUpsert, profileFindUnique } = vi.hoisted(() => ({
  userUpsert: vi.fn(),
  profileUpsert: vi.fn(),
  profileFindUnique: vi.fn(),
}));

function makeUniqueError(target: unknown) {
  return new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
    code: 'P2002',
    clientVersion: 'test',
    meta: { target },
  });
}

describe('UsersService.provisionFromVerifiedIdentity', () => {
  let service: UsersService;

  beforeEach(() => {
    userUpsert.mockResolvedValue(user);
    profileUpsert.mockReset();
    profileFindUnique.mockReset();
    service = new UsersService({
      user: { upsert: userUpsert },
      userProfile: { upsert: profileUpsert, findUnique: profileFindUnique },
    } as unknown as PrismaService);
  });

  afterEach(() => vi.clearAllMocks());

  it('creates a profile on the first verified request', async () => {
    profileUpsert.mockResolvedValue(profile);

    await expect(service.provisionFromVerifiedIdentity(identity)).resolves.toEqual({
      ...user,
      ...profile,
    });
    expect(profileUpsert).toHaveBeenCalledWith({
      where: { userId: user.id },
      create: { userId: user.id, firstName: 'Ayo', lastName: 'Ade' },
      update: {},
      select: { firstName: true, lastName: true, phone: true },
    });
  });

  it('returns an existing profile without changing its data', async () => {
    const existingProfile = { ...profile, firstName: 'Existing' };
    profileUpsert.mockResolvedValue(existingProfile);

    await expect(service.provisionFromVerifiedIdentity(identity)).resolves.toEqual({
      ...user,
      ...existingProfile,
    });
    expect(profileUpsert).toHaveBeenCalledWith(expect.objectContaining({ update: {} }));
  });

  it('returns the existing profile on repeated calls for the same user', async () => {
    profileUpsert.mockResolvedValue(profile);

    const first = await service.provisionFromVerifiedIdentity(identity);
    const second = await service.provisionFromVerifiedIdentity(identity);

    expect(first).toEqual(second);
    expect(profileUpsert).toHaveBeenCalledTimes(2);
  });

  it('recovers concurrent first-time provisioning from the profile userId conflict', async () => {
    const conflict = makeUniqueError(['userId']);
    profileUpsert.mockResolvedValueOnce(profile).mockRejectedValueOnce(conflict);
    profileFindUnique.mockResolvedValue(profile);

    const results = await Promise.all([
      service.provisionFromVerifiedIdentity(identity),
      service.provisionFromVerifiedIdentity(identity),
    ]);

    expect(results).toEqual([{ ...user, ...profile }, { ...user, ...profile }]);
    expect(profileFindUnique).toHaveBeenCalledWith({
      where: { userId: user.id },
      select: { firstName: true, lastName: true, phone: true },
    });
  });

  it('propagates unrelated unique-constraint errors', async () => {
    const error = makeUniqueError(['email']);
    profileUpsert.mockRejectedValue(error);

    await expect(service.provisionFromVerifiedIdentity(identity)).rejects.toBe(error);
    expect(profileFindUnique).not.toHaveBeenCalled();
  });

  it('propagates other Prisma errors', async () => {
    const error = new Prisma.PrismaClientKnownRequestError('Record not found', {
      code: 'P2025',
      clientVersion: 'test',
    });
    profileUpsert.mockRejectedValue(error);

    await expect(service.provisionFromVerifiedIdentity(identity)).rejects.toBe(error);
    expect(profileFindUnique).not.toHaveBeenCalled();
  });
});
