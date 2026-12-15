import { Injectable, NotFoundException, ConflictException, InternalServerErrorException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, LessThanOrEqual, In } from 'typeorm';
import { DepositEntity, TagEntity } from '@entities';
import { ISaveDepositDto } from '../dto/deposit.dto';
import { IDepositFilter } from '../models/deposit-filter.model';
import { IPaging } from '../models/paging.model';
import { SortOrder } from '../models/sort-order.model';
import { UserGroupsService } from '@modules/user-groups/user-groups.service';

@Injectable()
export class DepositService {
    public constructor(
        @InjectRepository(DepositEntity)
        private readonly depositRepository: Repository<DepositEntity>,
        @InjectRepository(TagEntity)
        private readonly tagRepository: Repository<TagEntity>,
        private readonly userGroupsService: UserGroupsService,
    ) { }

    public async getDepositList(
        filter: IDepositFilter,
        paging: IPaging,
        sort?: SortOrder<DepositEntity>,
    ): Promise<{ items: DepositEntity[]; total: number }> {
        const skip = paging.page * paging.limit;

        const where: any = {};

        // Если пользователь в группе — ищем вклады всех участников группы
        if (filter.userIds && filter.userIds.length > 0) {
            where.userId = In(filter.userIds);
        } else if (filter.userId !== undefined) {
            where.userId = filter.userId;
        }

        if (filter.bankId !== undefined) {
            where.bankId = filter.bankId;
        }

        // Фильтрация по тегам
        if (filter.tagIds && filter.tagIds.length > 0) {
            where.tags = { id: In(filter.tagIds) };
        }

        // При includeHistory: false — только актуальные (текущая дата входит в [startDate, endDate])
        // При includeHistory: true — все вклады без фильтрации по датам
        if (!filter.includeHistory) {
            const today = new Date();
            where.startDate = LessThanOrEqual(today);
            where.endDate = MoreThanOrEqual(today);
        }

        const [items, total] = await this.depositRepository.findAndCount({
            relations: ['bank', 'depositType', 'user', 'tags'],
            skip,
            take: paging.limit,
            where,
            order: sort ?? { endDate: 'desc' },
        });

        return { items, total };
    }

    public async getDeposit(id: number, userId: number): Promise<DepositEntity> {
        const deposit = await this.depositRepository.findOne({
            relations: ['bank', 'depositType', 'user', 'tags'],
            where: { id },
        });

        if (!deposit) {
            throw new NotFoundException('Deposit not found');
        }

        if (deposit.userId !== userId) {
            throw new ForbiddenException('Access denied. Deposit does not belong to user.');
        }

        return deposit;
    }

    public async deleteDeposit(id: number, userId: number): Promise<number> {
        const deposit = await this.getDeposit(id, userId);
        const deletedDeposit = await this.depositRepository.remove(deposit);
        return deletedDeposit.id;
    }

    public async saveDeposit({ deposit }: ISaveDepositDto, userId: number): Promise<DepositEntity> {
        try {
            const tagIds = deposit.tagIds;

            if (deposit.id) {
                const existingDeposit = await this.depositRepository.findOne({
                    where: { id: deposit.id },
                });

                if (existingDeposit) {
                    const savedDeposit = await this.depositRepository.save({
                        ...existingDeposit,
                        ...deposit,
                        userId,
                    });

                    // Обновляем теги
                    if (tagIds !== undefined) {
                        if (tagIds.length > 0) {
                            const tags = await this.tagRepository.find({ where: { id: In(tagIds) } });
                            savedDeposit.tags = tags;
                            await this.depositRepository.save(savedDeposit);
                        } else {
                            savedDeposit.tags = [];
                            await this.depositRepository.save(savedDeposit);
                        }
                    }

                    return this.getDeposit(savedDeposit.id as number, savedDeposit.userId as number);
                }
            }

            const newDeposit = this.depositRepository.create({ ...deposit, userId });
            await this.depositRepository.save(newDeposit);

            // Устанавливаем теги для нового депозита
            if (tagIds && tagIds.length > 0) {
                const tags = await this.tagRepository.find({ where: { id: In(tagIds) } });
                newDeposit.tags = tags;
                await this.depositRepository.save(newDeposit);
            }

            return this.getDeposit(newDeposit.id as number, newDeposit.userId as number);
        } catch (error) {
            throw new InternalServerErrorException('Failed to save deposit: ' + error.message);
        }
    }

    public async getDepositStats(userId: number): Promise<{ totalAmount: number; totalInterest: number }> {
        const { totalAmount, totalInterest } = await this.depositRepository
            .createQueryBuilder('deposit')
            .select('SUM(deposit.amount)', 'totalAmount')
            .addSelect('SUM(deposit.percent)', 'totalInterest')
            .where('deposit.userId = :userId', { userId })
            .getRawOne();

        return {
            totalAmount: totalAmount || 0,
            totalInterest: totalInterest || 0,
        };
    }

    public async getGroupOwner(groupId: number): Promise<any | null> {
        return await this.userGroupsService.getGroupOwner(groupId);
    }

    public async getGroupMemberUserIds(groupId: number): Promise<number[]> {
        return await this.userGroupsService.getGroupMemberUserIds(groupId);
    }

    public async getCurrentUserWithGroup(userId: number): Promise<any | null> {
        return await this.userGroupsService.getCurrentUserWithGroup(userId);
    }
}
