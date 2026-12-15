import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTagsToDepositsAndInvests1795950398064 implements MigrationInterface {
    name = 'AddTagsToDepositsAndInvests1795950398064'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create tag table
        await queryRunner.query(`CREATE TABLE "tag" ("id" SERIAL NOT NULL, "short_name" character varying(50) NOT NULL, "name" character varying(255), "color" character varying(7) NOT NULL DEFAULT '#000000', "archived" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_e79b5b5f2e1a1c1e1f1e1e1e1e1" PRIMARY KEY ("id"))`);

        // Add archived column to deposit table
        await queryRunner.query(`ALTER TABLE "deposit" ADD "archived" boolean NOT NULL DEFAULT false`);

        // Create deposit_tags_tag junction table
        await queryRunner.query(`CREATE TABLE "deposit_tags_tag" ("depositId" integer NOT NULL, "tagId" integer NOT NULL, CONSTRAINT "PK_a5c2c1e1f1e1e1e1e1e1e1e1" PRIMARY KEY ("depositId", "tagId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_deposit_tags_tag_depositId" ON "deposit_tags_tag" ("depositId") `);
        await queryRunner.query(`CREATE INDEX "IDX_deposit_tags_tag_tagId" ON "deposit_tags_tag" ("tagId") `);

        // Create invest_tags_tag junction table
        await queryRunner.query(`CREATE TABLE "invest_tags_tag" ("investId" integer NOT NULL, "tagId" integer NOT NULL, CONSTRAINT "PK_b6d3d2f2g2f2f2f2f2f2f2f2" PRIMARY KEY ("investId", "tagId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_invest_tags_tag_investId" ON "invest_tags_tag" ("investId") `);
        await queryRunner.query(`CREATE INDEX "IDX_invest_tags_tag_tagId" ON "invest_tags_tag" ("tagId") `);

        // Add foreign key constraints
        await queryRunner.query(`ALTER TABLE "deposit_tags_tag" ADD CONSTRAINT "FK_deposit_tags_tag_deposit" FOREIGN KEY ("depositId") REFERENCES "deposit"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "deposit_tags_tag" ADD CONSTRAINT "FK_deposit_tags_tag_tag" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "invest_tags_tag" ADD CONSTRAINT "FK_invest_tags_tag_invest" FOREIGN KEY ("investId") REFERENCES "invest"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "invest_tags_tag" ADD CONSTRAINT "FK_invest_tags_tag_tag" FOREIGN KEY ("tagId") REFERENCES "tag"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop foreign keys and junction tables
        await queryRunner.query(`ALTER TABLE "invest_tags_tag" DROP CONSTRAINT "FK_invest_tags_tag_tag"`);
        await queryRunner.query(`ALTER TABLE "invest_tags_tag" DROP CONSTRAINT "FK_invest_tags_tag_invest"`);
        await queryRunner.query(`DROP TABLE "invest_tags_tag"`);

        await queryRunner.query(`ALTER TABLE "deposit_tags_tag" DROP CONSTRAINT "FK_deposit_tags_tag_tag"`);
        await queryRunner.query(`ALTER TABLE "deposit_tags_tag" DROP CONSTRAINT "FK_deposit_tags_tag_deposit"`);
        await queryRunner.query(`DROP TABLE "deposit_tags_tag"`);

        // Remove archived column from deposit
        await queryRunner.query(`ALTER TABLE "deposit" DROP COLUMN "archived"`);

        // Drop tag table
        await queryRunner.query(`DROP TABLE "tag"`);
    }
}
