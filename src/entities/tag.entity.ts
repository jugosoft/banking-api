import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany } from 'typeorm';
import { DepositEntity } from './deposit.entity';
import { InvestEntity } from './invest.entity';

@Entity('tag')
export class TagEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'short_name', length: 50 })
    shortName: string;

    @Column({ nullable: true, length: 255 })
    name?: string;

    @Column({ type: 'varchar', length: 7, default: '#000000' })
    color: string;

    @Column({ default: false })
    archived: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToMany(() => DepositEntity, deposit => deposit.tags, { onDelete: 'CASCADE' })
    deposits: DepositEntity[];

    @ManyToMany(() => InvestEntity, invest => invest.tags, { onDelete: 'CASCADE' })
    invests: InvestEntity[];
}
