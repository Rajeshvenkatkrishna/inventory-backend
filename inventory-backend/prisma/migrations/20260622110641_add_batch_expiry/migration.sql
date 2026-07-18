-- AlterTable
ALTER TABLE `stocktransaction` ADD COLUMN `batchNumber` VARCHAR(191) NULL,
    ADD COLUMN `expiryDate` DATETIME(3) NULL;
