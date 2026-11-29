import { Module } from '@nestjs/common';
import { DepositController } from './deposit.controller';
import { DepositService } from './services/deposit.service';
import { DepositEntity } from '@entities';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserGroupsModule } from '@modules/user-groups/user-groups.module';

@Module({
    imports: [TypeOrmModule.forFeature([DepositEntity]), UserGroupsModule],
    controllers: [DepositController],
    providers: [
        DepositService
    ]
})
export class DepositModule { }
