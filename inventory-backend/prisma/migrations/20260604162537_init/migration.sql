-- CreateTable
CREATE TABLE `Item` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `itemCode` VARCHAR(191) NOT NULL,
    `particular` VARCHAR(191) NOT NULL,
    `uom` VARCHAR(191) NOT NULL,
    `subsection` VARCHAR(191) NOT NULL,
    `currentStock` DOUBLE NOT NULL,
    `unitPrice` DOUBLE NOT NULL,
    `minimumStock` DOUBLE NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Item_itemCode_key`(`itemCode`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
