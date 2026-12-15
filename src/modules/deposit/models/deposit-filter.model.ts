export interface IDepositFilter {
    includeHistory?: boolean;
    userId?: number;
    userIds?: number[];
    bankId?: number;
    tagIds?: number[];
}
