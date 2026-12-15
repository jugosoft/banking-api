import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvestEntity, InvestSnapshotEntity, TagEntity } from '@entities';
import { InvestController } from './invest.controller';
import { InvestService } from './services/invest.service';

@Module({
    imports: [TypeOrmModule.forFeature([InvestEntity, InvestSnapshotEntity, TagEntity])],
    controllers: [InvestController],
    providers: [
        InvestService
    ]
})
export class InvestModule { }
