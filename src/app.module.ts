import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthModule } from './modules/auth/auth.module';
import { AppDataSource } from './ormconfig';
import { DepositModule } from '@modules/deposit/deposit.module';
import { UserModule } from '@modules/users/users.module';
import { UserGroupsModule } from '@modules/user-groups/user-groups.module';
import { ReferenceModule } from '@modules/reference/reference.module';
import { StatisticsModule } from '@modules/statistics/statistics.module';
import { InvestModule } from '@modules/invest/invest.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env'
        }),
        TypeOrmModule.forRoot(AppDataSource.options),
        AuthModule,
        UserModule,
        UserGroupsModule,
        DepositModule,
        ReferenceModule,
        StatisticsModule,
        InvestModule
    ],

})
export class AppModule { }
