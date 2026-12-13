-- Pictures can now live on UploadThing instead of in the database.
ALTER TABLE "Photo" ALTER COLUMN "data" DROP NOT NULL;
ALTER TABLE "Photo" ADD COLUMN "url" TEXT;
ALTER TABLE "Photo" ADD COLUMN "key" TEXT;
