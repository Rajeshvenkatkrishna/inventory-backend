const prisma = require("../prisma/client");

/*
=================================
STOCK INWARD
=================================
*/

exports.stockInward = async (req, res) => {

    try {

        const {
            itemCode,
            quantity,
            unitPrice,
            remarks,
            batchNumber,
            expiryDate
        } = req.body;

        const item =
            await prisma.item.findUnique({
                where: { itemCode }
            });

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        const oldPrice = item.unitPrice;
        const stockBefore = item.currentStock;
        const stockAfter = stockBefore + Number(quantity);

        let priceChanged = false;

        if (Number(unitPrice) !== Number(oldPrice)) {

            priceChanged = true;

            const difference = Number(unitPrice) - Number(oldPrice);
            const percentage = (difference / oldPrice) * 100;

            await prisma.pricehistory.create({
                data: {
                    itemId: item.id,
                    oldPrice,
                    newPrice: Number(unitPrice),
                    difference,
                    percentage
                }
            });
        }

        await prisma.item.update({
            where: { id: item.id },
            data: {
                currentStock: stockAfter,
                unitPrice: Number(unitPrice),
                updatedAt: new Date()
            }
        });

        await prisma.stocktransaction.create({
            data: {
                itemId: item.id,
                transactionType: "INWARD",
                quantity: Number(quantity),
                unitPrice: Number(unitPrice),
                stockBefore,
                stockAfter,
                totalAmount: Number(quantity) * Number(unitPrice),
                remarks,
                batchNumber: batchNumber || null,
                expiryDate: expiryDate ? new Date(expiryDate) : null
            }
        });

        res.json({ success: true, priceChanged, stockBefore, stockAfter });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


/*
=================================
STOCK OUTWARD
=================================
*/

exports.stockOutward = async (req, res) => {

    try {

        const {
            itemCode,
            quantity,
            employeeName,
            employeeId,
            department,
            remarks,
            batchNumber,
            expiryDate
        } = req.body;

        const item =
            await prisma.item.findUnique({
                where: { itemCode }
            });

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        const stockBefore = item.currentStock;

        if (Number(quantity) > stockBefore) {
            return res.status(400).json({
                message: "Insufficient stock"
            });
        }

        const stockAfter = stockBefore - Number(quantity);

        await prisma.item.update({
            where: { id: item.id },
            data: { currentStock: stockAfter, updatedAt: new Date() }
        });

        await prisma.stocktransaction.create({
            data: {
                itemId: item.id,
                transactionType: "OUTWARD",
                quantity: Number(quantity),
                unitPrice: item.unitPrice,
                stockBefore,
                stockAfter,
                totalAmount: Number(quantity) * item.unitPrice,
                employeeName,
                employeeId,
                department,
                remarks,
                batchNumber: batchNumber || null,
                expiryDate: expiryDate ? new Date(expiryDate) : null
            }
        });

        res.json({ success: true, stockBefore, stockAfter });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


/*
=================================
STOCK RETURN
=================================
*/

exports.stockReturn = async (req, res) => {

    try {

        const {
            itemCode,
            quantity,
            employeeName,
            employeeId,
            department,
            remarks,
            batchNumber,
            expiryDate
        } = req.body;

        const item =
            await prisma.item.findUnique({
                where: { itemCode }
            });

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        const stockBefore = item.currentStock;
        const stockAfter = stockBefore + Number(quantity);

        await prisma.item.update({
            where: { id: item.id },
            data: { currentStock: stockAfter }
        });

        await prisma.stocktransaction.create({
            data: {
                itemId: item.id,
                transactionType: "RETURN",
                quantity: Number(quantity),
                unitPrice: item.unitPrice,
                stockBefore,
                stockAfter,
                totalAmount: Number(quantity) * item.unitPrice,
                employeeName,
                employeeId,
                department,
                remarks,
                batchNumber: batchNumber || null,
                expiryDate: expiryDate ? new Date(expiryDate) : null
            }
        });

        res.json({ success: true, stockBefore, stockAfter });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};