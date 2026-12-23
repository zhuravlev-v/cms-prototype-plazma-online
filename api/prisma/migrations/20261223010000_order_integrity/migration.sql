CREATE TYPE "OrderCurrency" AS ENUM ('RUB');

ALTER TABLE "Order" ALTER COLUMN "currency" DROP DEFAULT;
ALTER TABLE "Order" ALTER COLUMN "currency" TYPE "OrderCurrency" USING "currency"::"OrderCurrency";
ALTER TABLE "Order" ALTER COLUMN "currency" SET DEFAULT 'RUB';

ALTER TABLE "Order"
    ADD COLUMN "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ADD COLUMN "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE "Order"
    ADD CONSTRAINT "Order_status_combination_check" CHECK (
        ("processingStatus" = 'completed' AND "processingStage" = 'fulfilled' AND "paymentStatus" = 'paid')
        OR ("processingStatus" = 'processing' AND "processingStage" <> 'fulfilled' AND "paymentStatus" <> 'refunded')
        OR ("processingStatus" = 'cancelled' AND "processingStage" <> 'fulfilled')
    );

ALTER TABLE "OrderItem"
    ADD CONSTRAINT "OrderItem_quantity_positive_check" CHECK ("quantity" > 0),
    ADD CONSTRAINT "OrderItem_unit_price_nonnegative_check" CHECK ("unitPriceKopecks" >= 0),
    ADD CONSTRAINT "OrderItem_line_total_nonnegative_check" CHECK ("lineTotalKopecks" >= 0),
    ADD CONSTRAINT "OrderItem_line_total_consistent_check" CHECK (
        ("unitPriceKopecks" IS NULL AND "lineTotalKopecks" IS NULL)
        OR (
            "unitPriceKopecks" IS NOT NULL
            AND "lineTotalKopecks" IS NOT NULL
            AND "lineTotalKopecks"::BIGINT = "quantity"::BIGINT * "unitPriceKopecks"::BIGINT
        )
    );
