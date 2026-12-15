import { TagEntity } from '@entities';

export class TagResponseDto {
    readonly id: number;
    readonly shortName: string;
    readonly name?: string;
    readonly color: string;

    private constructor(id: number, shortName: string, name: string | undefined, color: string) {
        this.id = id;
        this.shortName = shortName;
        this.name = name;
        this.color = color;
    }

    static fromEntity(tag: TagEntity): TagResponseDto {
        return new TagResponseDto(
            tag.id,
            tag.shortName,
            tag.name,
            tag.color
        );
    }
}
