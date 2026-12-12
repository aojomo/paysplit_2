var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async provisionFromVerifiedIdentity(identity) {
        const user = await this.prisma.user.upsert({
            where: { authUserId: identity.id },
            create: { authUserId: identity.id, email: identity.email },
            update: { email: identity.email },
            select: { id: true, email: true, role: true, createdAt: true },
        });
        const firstName = typeof identity.metadata?.first_name === 'string' ? identity.metadata.first_name : null;
        const lastName = typeof identity.metadata?.last_name === 'string' ? identity.metadata.last_name : null;
        let profile;
        try {
            profile = await this.prisma.userProfile.upsert({
                where: { userId: user.id },
                create: { userId: user.id, firstName, lastName },
                update: {},
                select: { firstName: true, lastName: true, phone: true },
            });
        }
        catch (error) {
            if (!isUserProfileUserIdConflict(error))
                throw error;
            const existingProfile = await this.prisma.userProfile.findUnique({
                where: { userId: user.id },
                select: { firstName: true, lastName: true, phone: true },
            });
            if (!existingProfile)
                throw error;
            profile = existingProfile;
        }
        return { ...user, ...profile };
    }
    async getProfile(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                email: true,
                profile: {
                    select: {
                        firstName: true,
                        lastName: true,
                        phone: true,
                        country: true,
                    },
                },
            },
        });
        if (!user)
            throw new NotFoundException('User not found');
        return {
            email: user.email,
            firstName: user.profile?.firstName ?? null,
            lastName: user.profile?.lastName ?? null,
            phone: user.profile?.phone ?? null,
            country: user.profile?.country ?? 'NG',
        };
    }
    async updateProfile(userId, input) {
        return this.prisma.userProfile.upsert({
            where: { userId },
            create: { userId, ...input },
            update: input,
            select: {
                firstName: true,
                lastName: true,
                phone: true,
                country: true,
            },
        });
    }
    async getNotificationPreferences(userId) {
        const profile = await this.prisma.userProfile.findUnique({
            where: { userId },
            select: { salaryNotifications: true, transferNotifications: true },
        });
        return profile ?? { salaryNotifications: true, transferNotifications: true };
    }
    async updateNotificationPreferences(userId, input) {
        return this.prisma.userProfile.upsert({
            where: { userId },
            create: { userId, ...input },
            update: input,
            select: { salaryNotifications: true, transferNotifications: true },
        });
    }
};
UsersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], UsersService);
export { UsersService };
function isUserProfileUserIdConflict(error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) || error.code !== 'P2002')
        return false;
    const target = error.meta?.target;
    return (target === 'UserProfile_userId_key' ||
        target === 'userId' ||
        (Array.isArray(target) && target.length === 1 && target[0] === 'userId'));
}
//# sourceMappingURL=users.service.js.map