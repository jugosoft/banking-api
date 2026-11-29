import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, UseGuards } from '@nestjs/common';

import { UserService } from '@modules/users/services/user/user.service';
import { UserGroupsService } from './user-groups.service';
import { InviteUserInput } from './inputs/invite-user.input';
import { GetCurrentUserId } from '@common/decorators';
import { AtGuard } from '@common/guards';
import { IApiResponse } from '@common/types';
import { UserResponseDto } from '@modules/users/dto/user-response.dto';
import { InviteResponseDto } from './dto/invite-response.dto';

@Controller('users/groups')
export class UserGroupsController {
    constructor(
        private readonly userService: UserService,
        private readonly userGroupsService: UserGroupsService
    ) { }

    @UseGuards(AtGuard)
    @Post('invite')
    @HttpCode(HttpStatus.OK)
    public async inviteUser(
        @Body() inviteInput: InviteUserInput,
        @GetCurrentUserId() userId: number
    ): Promise<IApiResponse<InviteResponseDto>> {
        const invite = await this.userGroupsService.inviteUser(inviteInput, userId);
        const inviteDto = InviteResponseDto.fromEntity(invite);
        return {
            success: true,
            data: inviteDto
        };
    }

    @UseGuards(AtGuard)
    @Get('invites')
    @HttpCode(HttpStatus.OK)
    public async getInvites(
        @GetCurrentUserId() userId: number
    ): Promise<IApiResponse<InviteResponseDto[]>> {
        const currentUser = await this.userService.getOneUser(userId);
        const invites = await this.userGroupsService.getPendingInvitesByUsername(currentUser.username);
        const inviteDtos = invites.map(invite => InviteResponseDto.fromEntity(invite));
        return {
            success: true,
            data: inviteDtos
        };
    }

    @UseGuards(AtGuard)
    @Post('invites/:id/accept')
    @HttpCode(HttpStatus.OK)
    public async acceptInvite(
        @Param('id') inviteId: number,
        @GetCurrentUserId() userId: number
    ): Promise<IApiResponse<UserResponseDto>> {
        const group = await this.userGroupsService.acceptInvite(inviteId, userId);
        const currentUser = await this.userService.getOneUser(userId);
        const userDto = UserResponseDto.fromEntity(currentUser);
        return {
            success: true,
            data: userDto
        };
    }
}
