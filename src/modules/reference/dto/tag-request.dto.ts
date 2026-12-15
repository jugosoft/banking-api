import { IsNotEmpty, IsString, IsOptional, IsNumber, Matches } from 'class-validator';

export class TagRequestDto {
    @IsOptional()
    @IsNumber()
    id?: number;

    @IsNotEmpty()
    @IsString()
    shortName: string;

    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    @Matches(/^#[0-9A-Fa-f]{6}$/, { message: 'Color must be a valid HEX format (#RRGGBB)' })
    color?: string;
}
