import { BankResponseDto } from '@modules/reference/dto/bank-response.dto';
import { DepositTypeResponseDto } from '@modules/reference/dto/deposit-type-response.dto';
import { TagResponseDto } from '@modules/reference/dto/tag-response.dto';
import { InvestEntity } from '@entities';

export class InvestListItemResponseDto {
    readonly id: number;
    readonly amount: number;
    readonly startDate: Date;
    readonly bank: BankResponseDto;
    readonly depositType: DepositTypeResponseDto;
    readonly tags: TagResponseDto[];

    private constructor(
        id: number,
        amount: number,
        startDate: Date,
        bank: BankResponseDto,
        depositType: DepositTypeResponseDto,
        tags: TagResponseDto[]
    ) {
        this.id = id;
        this.amount = amount;
        this.startDate = startDate;
        this.bank = bank;
        this.depositType = depositType;
        this.tags = tags;
    }

    static fromEntity(invest: InvestEntity): InvestListItemResponseDto {
        const tags = invest.tags?.map(tag => TagResponseDto.fromEntity(tag)) ?? [];
        return new InvestListItemResponseDto(
            invest.id,
            invest.amount,
            invest.startDate,
            BankResponseDto.fromEntity(invest.bank),
            DepositTypeResponseDto.fromEntity(invest.depositType),
            tags
        );
    }
}
