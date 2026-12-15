import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReferenceController } from './reference.controller';
import { ReferenceService } from './services/reference.service';
import { TagEntity } from '@entities';

@Module({
    controllers: [ReferenceController],
    providers: [ReferenceService],
    imports: [TypeOrmModule.forFeature([TagEntity])],
    exports: [ReferenceService],
})
export class ReferenceModule { }
