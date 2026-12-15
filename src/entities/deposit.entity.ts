import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, Index, ManyToMany, JoinTable } from 'typeorm';
import { UserEntity } from './user.entity';
import { BankEntity } from './bank.entity';
import { DepositTypeEntity } from './deposit-type.entity';
import { TagEntity } from './tag.entity';

@Entity('deposit')
export class DepositEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    amount: number;

    @Column({ type: 'decimal', precision: 10, scale: 4 })
    percent: number;

    @Column({ nullable: true })
    name?: string;

    @Column({ nullable: true })
    description?: string;

    @Column({ default: false })
    capitalization: boolean;

    @Index()
    @Column()
    userId: number;

    @Index()
    @Column({ nullable: true })
    bankId?: number;

    @Column({ nullable: true })
    depositTypeId?: number;

    @Index()
    @CreateDateColumn()
    startDate: Date;

    @Index()
    @Column({ type: 'timestamp' })
    endDate: Date;

    @Column({ default: false })
    archived: boolean;

    @ManyToMany(() => TagEntity, tag => tag.deposits, { cascade: true })
    @JoinTable({
        name: 'deposit_tags_tag',
        joinColumn: { name: 'depositId', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'tagId', referencedColumnName: 'id' },
    })
    tags: TagEntity[];

    @ManyToOne(() => UserEntity, user => user.deposits, { onDelete: 'SET NULL', eager: true })
    @JoinColumn({ name: 'userId' })
    user?: UserEntity;

    @ManyToOne(() => BankEntity, bank => bank.deposits, { onDelete: 'SET NULL', eager: true })
    @JoinColumn({ name: 'bankId' })
    bank?: BankEntity;

    @ManyToOne(() => DepositTypeEntity, depositType => depositType.deposits, { onDelete: 'SET NULL', eager: true })
    @JoinColumn({ name: 'depositTypeId' })
    depositType?: DepositTypeEntity;
}