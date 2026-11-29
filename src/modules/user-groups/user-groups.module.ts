import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserGroupsController } from './user-groups.controller';
import { UserGroupsService } from './user-groups.service';
import { UserModule } from '@modules/users/users.module';
import { UserEntity, UserGroupEntity, UserGroupInviteEntity } from '@entities';

@Module({
    imports: [
        TypeOrmModule.forFeature([UserEntity, UserGroupEntity, UserGroupInviteEntity]),
        UserModule,
    ],
    controllers: [UserGroupsController],
    providers: [UserGroupsService],
    exports: [UserGroupsService],
})
export class UserGroupsModule { }
