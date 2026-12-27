import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_lesson_requests_lesson_id" AS ENUM('starter', 'group', 'tactics');
  CREATE TYPE "public"."enum_lesson_requests_gear_option" AS ENUM('none', 'included');
  CREATE TYPE "public"."enum_lesson_requests_status" AS ENUM('pending', 'confirmed', 'cancelled');
  CREATE TABLE "lesson_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"player_name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"lesson_id" "enum_lesson_requests_lesson_id" NOT NULL,
  	"gear_option" "enum_lesson_requests_gear_option" DEFAULT 'none' NOT NULL,
  	"total_price" numeric NOT NULL,
  	"slot_date" varchar NOT NULL,
  	"status" "enum_lesson_requests_status" DEFAULT 'pending' NOT NULL,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "lesson_requests_id" integer;
  CREATE INDEX "lesson_requests_updated_at_idx" ON "lesson_requests" USING btree ("updated_at");
  CREATE INDEX "lesson_requests_created_at_idx" ON "lesson_requests" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lesson_requests_fk" FOREIGN KEY ("lesson_requests_id") REFERENCES "public"."lesson_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_lesson_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("lesson_requests_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "lesson_requests" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "lesson_requests" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lesson_requests_fk";
  
  DROP INDEX "payload_locked_documents_rels_lesson_requests_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "lesson_requests_id";
  DROP TYPE "public"."enum_lesson_requests_lesson_id";
  DROP TYPE "public"."enum_lesson_requests_gear_option";
  DROP TYPE "public"."enum_lesson_requests_status";`)
}
